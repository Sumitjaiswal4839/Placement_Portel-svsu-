import firebase_admin
from firebase_admin import credentials, firestore, auth, storage
from flask import Flask, request, jsonify
from flask_cors import CORS
from functools import wraps
import os
import sys
import json
import pandas as pd
from flasgger import Swagger

# Optional advanced setups (Flask-Limiter, Sentry)
try:
    from flask_limiter import Limiter
    from flask_limiter.util import get_remote_address
    has_limiter = True
except ImportError:
    has_limiter = False

try:
    import sentry_sdk
    from sentry_sdk.integrations.flask import FlaskIntegration
    SENTRY_DSN = os.environ.get('SENTRY_DSN')
    if SENTRY_DSN:
        sentry_sdk.init(
            dsn=SENTRY_DSN,
            integrations=[FlaskIntegration()],
            traces_sample_rate=float(os.environ.get('SENTRY_TRACES_SAMPLE_RATE', '0.1'))
        )
    else:
        # Sentry not configured in environment
        pass
except ImportError:
    pass

# Initialize Firebase Admin SDK using environment variables.
SERVICE_ACCOUNT_PATH = os.environ.get('SERVICE_ACCOUNT_PATH')
SERVICE_ACCOUNT_JSON = os.environ.get('SERVICE_ACCOUNT_JSON')
FIREBASE_STORAGE_BUCKET = os.environ.get('FIREBASE_STORAGE_BUCKET', 'prep-ai-9423f.firebasestorage.app')

db = None
bucket = None

try:
    if SERVICE_ACCOUNT_JSON:
        sa_dict = json.loads(SERVICE_ACCOUNT_JSON)
        cred = credentials.Certificate(sa_dict)
        firebase_admin.initialize_app(cred, {'storageBucket': FIREBASE_STORAGE_BUCKET})
        print("✅ Firebase initialized from SERVICE_ACCOUNT_JSON.")
    elif SERVICE_ACCOUNT_PATH and os.path.exists(SERVICE_ACCOUNT_PATH):
        cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
        firebase_admin.initialize_app(cred, {'storageBucket': FIREBASE_STORAGE_BUCKET})
        print(f"✅ Firebase initialized from {SERVICE_ACCOUNT_PATH}.")
    else:
        print("❌ WARNING: No service account provided; Firebase Admin not initialized.")
except Exception as e:
    print(f"❌ Firebase initialization error: {e}")

try:
    db = firestore.client() if firebase_admin._apps else None
    bucket = storage.bucket() if firebase_admin._apps else None
except Exception:
    db = None
    bucket = None

app = Flask(__name__)
CORS(app)

# Swagger/OpenAPI
swagger_template = {
    "swagger": "2.0",
    "info": {
        "title": "Prep-AI Backend API",
        "description": "API documentation for Prep-AI backend analytics and management endpoints.",
        "version": "1.0.0"
    },
    "basePath": "/",
}
Swagger(app, template=swagger_template)

# Input validation
try:
    from validators import UpdateProfileModel, CreateDriveModel, SaveAiScoreModel, validate_model
except Exception:
    # If validators not available, define no-op placeholders
    UpdateProfileModel = None
    CreateDriveModel = None
    SaveAiScoreModel = None
    def validate_model(a,b):
        return None

if has_limiter:
    RATE_LIMIT_STORAGE_URI = os.environ.get('RATE_LIMIT_STORAGE_URI') or os.environ.get('REDIS_URL') or 'memory://'
    limiter = Limiter(
        get_remote_address,
        app=app,
        default_limits=[os.environ.get('DEFAULT_RATE_LIMIT', '200 per day'), os.environ.get('DEFAULT_RATE_LIMIT_HOURLY', '50 per hour')],
        storage_uri=RATE_LIMIT_STORAGE_URI
    )
    rate_limit = limiter.limit
else:
    # No-op decorator when limiter is not available
    def rate_limit(_):
        def decorator(f):
            return f
        return decorator

# Caching (Flask-Caching)
try:
    from flask_caching import Cache
    has_cache = True
except ImportError:
    has_cache = False

# Configure cache (Redis-backed if available)
cache = None
if has_cache:
    cache_config = {
        'CACHE_TYPE': 'RedisCache' if (os.environ.get('RATE_LIMIT_STORAGE_URI') or os.environ.get('REDIS_URL')) else 'SimpleCache'
    }
    # Redis URL environment variables
    redis_url = os.environ.get('RATE_LIMIT_STORAGE_URI') or os.environ.get('REDIS_URL')
    if redis_url:
        cache_config['CACHE_REDIS_URL'] = redis_url
    cache = Cache(config=cache_config)
    cache.init_app(app)

# Auth Middleware
def require_auth(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({"error": "Missing or invalid authorization header"}), 401
        
        token = auth_header.split('Bearer ')[1]
        try:
            decoded_token = auth.verify_id_token(token)
            request.user = decoded_token
        except Exception as e:
            return jsonify({"error": "Invalid or expired token"}), 401
            
        return f(*args, **kwargs)
    return decorated_function

# =======================================================
# Routes
# =======================================================

@app.route('/update_profile', methods=['POST'])
@rate_limit("60 per minute")
@require_auth
def update_profile():
    """
    Update a student's profile
    ---
    tags:
        - users
    parameters:
        - in: header
            name: Authorization
            type: string
            required: true
            description: Bearer <firebase id token>
        - in: body
            name: body
            required: true
            schema:
                type: object
                properties:
                    uid:
                        type: string
                    name:
                        type: string
                    cgpa:
                        type: number
    responses:
        200:
            description: Profile updated
        400:
            description: Validation Error
        401:
            description: Unauthorized
        500:
            description: Server Error
    """
    try:
        data = request.json
        # Validate input
        validation_error = None
        if UpdateProfileModel is not None:
            validation_error = validate_model(UpdateProfileModel, data or {})
        if validation_error:
            return jsonify({"error": "Validation Error", "details": validation_error}), 400
        user_id = data.get('uid')
        if not user_id or user_id != request.user.get('uid'):
            return jsonify({"error": "Unauthorized user ID"}), 403
            
        user_ref = db.collection('users').document(user_id)
        
        # Firestore Transaction for Atomic Updates (e.g. tracking update counts)
        transaction = db.transaction()
        @firestore.transactional
        def update_in_transaction(transaction, user_ref, data):
            snapshot = user_ref.get(transaction=transaction)
            updates_count = 1
            if snapshot.exists:
                updates_count = snapshot.get('updates_count') or 0
                updates_count += 1
            
            transaction.set(user_ref, {
                'name': data.get('name'),
                'cgpa': float(data.get('cgpa', 0)),
                'branch': data.get('branch'),
                'skills': data.get('skills'),
                'role': 'student',
                'updates_count': updates_count
            }, merge=True)
            
        update_in_transaction(transaction, user_ref, data)
        return jsonify({"status": "Profile Updated Successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/upload_resume', methods=['POST'])
@rate_limit("5 per minute")
@require_auth
def upload_resume():
    """
    Upload resume PDF for a user
    ---
    tags:
        - users
    consumes:
        - multipart/form-data
    parameters:
        - in: header
            name: Authorization
            type: string
            required: true
        - in: formData
            name: uid
            type: string
            required: true
        - in: formData
            name: resume
            type: file
            required: true
    responses:
        200:
            description: URL of uploaded resume
        400:
            description: Bad Request
    """
    try:
        user_id = request.form.get('uid')
        if not user_id or user_id != request.user.get('uid'):
            return jsonify({"error": "Unauthorized user ID"}), 403

        if 'resume' not in request.files:
            return jsonify({"error": "No resume file provided"}), 400
            
        file = request.files['resume']
        blob = bucket.blob(f"resumes/{user_id}.pdf")
        blob.upload_from_file(file, content_type='application/pdf')
        blob.make_public()
        
        db.collection('users').document(user_id).set({
            'resumeURL': blob.public_url
        }, merge=True)
        return jsonify({"url": blob.public_url}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/create_drive', methods=['POST'])
@rate_limit("10 per hour")
@require_auth
def create_drive():
    """
    Create a placement drive
    ---
    tags:
        - drives
    parameters:
        - in: header
            name: Authorization
            type: string
            required: true
        - in: body
            name: body
            required: true
            schema:
                type: object
                properties:
                    companyName:
                        type: string
                    jobRole:
                        type: string
                    ctc:
                        type: string
                    minCGPA:
                        type: number
    responses:
        201:
            description: Drive created
        400:
            description: Validation Error
        403:
            description: Unauthorized role
    """
    try:
        # Check if user is admin or faculty (simplified check via custom claims or token)
        # Ideally, we fetch the user from DB to verify role
        user_doc = db.collection('users').document(request.user.get('uid')).get()
        if not user_doc.exists or user_doc.to_dict().get('role') not in ['admin', 'faculty']:
             return jsonify({"error": "Unauthorized role"}), 403

        drive_data = request.json or {}
        # Validate input
        validation_error = None
        if CreateDriveModel is not None:
            validation_error = validate_model(CreateDriveModel, drive_data)
        if validation_error:
            return jsonify({"error": "Validation Error", "details": validation_error}), 400
            
        new_drive = {
            'companyName': drive_data.get('companyName'),
            'jobRole': drive_data.get('jobRole'),
            'ctc': drive_data.get('ctc'),
            'minCGPA': float(drive_data.get('minCGPA', 0)),
            'status': 'active',
            'createdAt': firestore.SERVER_TIMESTAMP
        }
        db.collection('drives').add(new_drive)
        # Invalidate caches affected by drive creation (simple approach)
        if cache:
            try:
                cache.clear()
            except Exception:
                pass
        return jsonify({"status": "Drive Created"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/save_ai_score', methods=['POST'])
@rate_limit("30 per minute")
@require_auth
def save_ai_score():
    """
    Save AI mock interview score and feedback
    ---
    tags:
        - analytics
    parameters:
        - in: header
            name: Authorization
            type: string
            required: true
        - in: body
            name: body
            required: true
            schema:
                type: object
                properties:
                    uid:
                        type: string
                    score:
                        type: number
                    feedback:
                        type: string
    responses:
        200:
            description: Saved
        400:
            description: Validation Error
        403:
            description: Unauthorized
    """
    try:
        data = request.json or {}
        validation_error = None
        if SaveAiScoreModel is not None:
            validation_error = validate_model(SaveAiScoreModel, data)
        if validation_error:
            return jsonify({"error": "Validation Error", "details": validation_error}), 400
        student_id = data.get('uid')
        if not student_id or student_id != request.user.get('uid'):
            return jsonify({"error": "Unauthorized"}), 403
            
        score_data = {
            'mock_interview_score': data.get('score'),
            'feedback': data.get('feedback'),
            'weak_areas': data.get('weak_areas'),
            'timestamp': firestore.SERVER_TIMESTAMP
        }
        db.collection('users').document(student_id).collection('prep_scores').add(score_data)
        return jsonify({"status": "AI Analytics Saved"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/get_eligible_students/<drive_id>', methods=['GET'])
@rate_limit("60 per minute")
@require_auth
def get_eligible_students(drive_id):
    """Get eligible students for a drive
    ---
    tags:
      - drives
    parameters:
      - in: path
        name: drive_id
        type: string
        required: true
    responses:
      200:
        description: List of eligible students
    """
    try:
        # Use memoization to cache results per drive id for short time
        if cache:
            cache_key = f"eligible_students_{drive_id}"
            cached = cache.get(cache_key)
            if cached is not None:
                return jsonify(cached), 200

        user_doc = db.collection('users').document(request.user.get('uid')).get()
        if not user_doc.exists or user_doc.to_dict().get('role') not in ['admin', 'faculty']:
             return jsonify({"error": "Unauthorized role"}), 403

        drive_doc = db.collection('drives').document(drive_id).get()
        if not drive_doc.exists:
            return jsonify({"error": "Drive not found"}), 404
            
        drive = drive_doc.to_dict()
        min_cgpa = float(drive.get('minCGPA', 0))
        
        students_ref = db.collection('users').where('role', '==', 'student').where('cgpa', '>=', min_cgpa)
        eligible_students = []
        for doc in students_ref.stream():
            student_data = doc.to_dict()
            student_data['id'] = doc.id
            eligible_students.append(student_data)
        
        # Cache results per drive id for short TTL
        if cache:
            try:
                cache.set(cache_key, eligible_students, timeout=300)
            except Exception:
                pass
        return jsonify(eligible_students), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/log_error', methods=['POST'])
def log_error():
    # Intentionally not auth-protected so frontend can log auth-related errors too
    try:
        data = request.json
        error_message = data.get('error', 'Unknown Error')
        timestamp = data.get('timestamp', 'Unknown Time')
        # Log structured JSON to stdout so platform (Docker/K8s) can collect it.
        log_record = {
            "level": "error",
            "timestamp": timestamp,
            "message": error_message,
            "source": "frontend"
        }
        print(json.dumps(log_record))
        return jsonify({"status": "Error Logged"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/get_internships', methods=['GET'])
def get_internships():
    try:
        # Heavy operation: read Excel file. Use cache to avoid repeated IO.
        cache_key = 'internships_all'
        if cache:
            try:
                cached = cache.get(cache_key)
                if cached is not None:
                    return jsonify(cached), 200
            except Exception:
                pass

        file_path = os.path.join(os.path.dirname(__file__), 'data', 'India_Internship_Job_Database.xlsx')
        if not os.path.exists(file_path):
            return jsonify({"error": "Database file not found"}), 404
            
        df = pd.read_excel(file_path)
        df = df.where(pd.notnull(df), None)
        
        column_mapping = {
            '#': 'id',
            'Category': 'category',
            'Subcategory': 'subcategory',
            'Organisation / Company Name': 'organisation',
            'HQ / Location': 'location',
            'Opportunity Type': 'opportunityType',
            'Work Mode': 'workMode',
            'Eligible For': 'eligibleFor',
            'Website': 'website'
        }
        df = df.rename(columns=column_mapping)
        result = df.to_dict(orient='records')

        if cache:
            try:
                # Cache for 6 hours
                cache.set(cache_key, result, timeout=21600)
            except Exception:
                pass
        
        return jsonify(result), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"}), 200


@app.route('/ready', methods=['GET'])
def ready():
    # Basic readiness: check if DB client is available when expected
    ready_state = True
    if firebase_admin._apps and db is None:
        ready_state = False
    status_code = 200 if ready_state else 503
    return jsonify({"ready": ready_state}), status_code

if __name__ == '__main__':
    print("Starting PrepAI Flask Backend (Secured)...")
    app.run(debug=True, port=5000)
