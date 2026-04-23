import firebase_admin
from firebase_admin import credentials, firestore, auth, storage
from flask import Flask, request, jsonify
from flask_cors import CORS # React frontend ko connect karne ke liye

import os
import sys

# Firebase Initialization
# IMPORTANT: Yahan apne Firebase Console se generate ki gayi Service Account Key ka path daalein
key_path = "serviceAccountKey.json"

if not os.path.exists(key_path):
    print("\n" + "="*60)
    print("❌ ERROR: Firebase Admin SDK initialization failed.")
    print(f"Could not find '{key_path}'.")
    print("Please download your Service Account Key from Firebase Console,")
    print(f"rename it to '{key_path}', and place it inside the 'backend' folder.")
    print("="*60 + "\n")
    # Using dummy objects to prevent import crashes, but routes will fail if accessed.
    db = None
    bucket = None
else:
    try:
        cred = credentials.Certificate(key_path)
        firebase_admin.initialize_app(cred, {
            'storageBucket': 'prep-ai-9423f.firebasestorage.app' # Aapki firebase.js se bucket name
        })
        print("✅ Firebase initialized successfully.")
        db = firestore.client()
        bucket = storage.bucket()
    except Exception as e:
        print(f"❌ Initialization Error: {e}")
        db = None
        bucket = None

app = Flask(__name__)
CORS(app) # Allow cross-origin requests from React

# =======================================================
# A. Student Profile & Resume Management
# =======================================================

@app.route('/update_profile', methods=['POST'])
def update_profile():
    data = request.json
    user_id = data.get('uid')
    
    if not user_id:
        return jsonify({"error": "User ID is required"}), 400
        
    # Firestore mein student data save karna
    user_ref = db.collection('users').document(user_id)
    user_ref.set({
        'name': data.get('name'),
        'cgpa': float(data.get('cgpa', 0)),
        'branch': data.get('branch'),
        'skills': data.get('skills'),
        'role': 'student'
    }, merge=True)
    
    return jsonify({"status": "Profile Updated Successfully"}), 200

@app.route('/upload_resume', methods=['POST'])
def upload_resume():
    user_id = request.form.get('uid')
    if 'resume' not in request.files:
        return jsonify({"error": "No resume file provided"}), 400
        
    file = request.files['resume']
    
    # Firebase Storage mein upload
    blob = bucket.blob(f"resumes/{user_id}.pdf")
    blob.upload_from_file(file, content_type='application/pdf')
    blob.make_public() # Public URL generate karne ke liye
    
    # URL ko Firestore mein update karna
    db.collection('users').document(user_id).set({
        'resumeURL': blob.public_url
    }, merge=True)
    
    return jsonify({"url": blob.public_url}), 200

# =======================================================
# B. Faculty Portal: Create Placement Drive
# =======================================================

@app.route('/create_drive', methods=['POST'])
def create_drive():
    drive_data = request.json
    
    new_drive = {
        'companyName': drive_data.get('companyName'),
        'jobRole': drive_data.get('jobRole'),
        'ctc': drive_data.get('ctc'),
        'minCGPA': float(drive_data.get('minCGPA', 0)),
        'status': 'active',
        'createdAt': firestore.SERVER_TIMESTAMP
    }
    
    db.collection('drives').add(new_drive)
    return jsonify({"status": "Drive Created"}), 201

# =======================================================
# C. Prep-AI: Analytics & Monitoring
# =======================================================

@app.route('/save_ai_score', methods=['POST'])
def save_ai_score():
    data = request.json
    student_id = data.get('uid')
    
    if not student_id:
        return jsonify({"error": "User ID is required"}), 400
        
    # Prep-AI metrics: technical skills, communication
    score_data = {
        'mock_interview_score': data.get('score'),
        'feedback': data.get('feedback'),
        'weak_areas': data.get('weak_areas'),
        'timestamp': firestore.SERVER_TIMESTAMP
    }
    
    db.collection('users').document(student_id).collection('prep_scores').add(score_data)
    return jsonify({"status": "AI Analytics Saved"}), 200

# =======================================================
# D. Automated Shortlisting Script
# =======================================================

@app.route('/get_eligible_students/<drive_id>', methods=['GET'])
def get_eligible_students(drive_id):
    drive_doc = db.collection('drives').document(drive_id).get()
    
    if not drive_doc.exists:
        return jsonify({"error": "Drive not found"}), 404
        
    drive = drive_doc.to_dict()
    min_cgpa = float(drive.get('minCGPA', 0))
    
    # Database se filter karna
    students_ref = db.collection('users').where('role', '==', 'student').where('cgpa', '>=', min_cgpa)
    
    eligible_students = []
    for doc in students_ref.stream():
        student_data = doc.to_dict()
        student_data['id'] = doc.id
        eligible_students.append(student_data)
    
    return jsonify(eligible_students), 200

# Server Run Config
if __name__ == '__main__':
    print("Starting PrepAI Flask Backend...")
    app.run(debug=True, port=5000)
