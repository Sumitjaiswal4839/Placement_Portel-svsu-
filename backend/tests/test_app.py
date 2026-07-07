import pytest
from unittest.mock import patch, MagicMock

# We need to mock firebase_admin before importing app
with patch('firebase_admin.initialize_app'), patch('firebase_admin.credentials.Certificate'), patch('firebase_admin.firestore.client'), patch('firebase_admin.storage.bucket'):
    from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_log_error(client):
    response = client.post('/log_error', json={'error': 'Test Error', 'timestamp': '2026-07-05'})
    assert response.status_code == 200
    assert b'Error Logged' in response.data

@patch('app.auth.verify_id_token')
@patch('app.db.collection')
def test_update_profile_success(mock_collection, mock_verify, client):
    # Mock Auth
    mock_verify.return_value = {'uid': 'user123'}
    
    # Mock Firestore
    mock_doc = MagicMock()
    mock_collection.return_value.document.return_value = mock_doc

    response = client.post('/update_profile', 
                           headers={'Authorization': 'Bearer mock_token'},
                           json={'uid': 'user123', 'name': 'John Doe', 'cgpa': 8.5})
                           
    assert response.status_code == 200
    mock_doc.set.assert_called_once()
    assert b'Profile Updated Successfully' in response.data

@patch('app.auth.verify_id_token')
def test_update_profile_unauthorized(mock_verify, client):
    mock_verify.return_value = {'uid': 'different_user'}
    
    response = client.post('/update_profile', 
                           headers={'Authorization': 'Bearer mock_token'},
                           json={'uid': 'user123'})
                           
    assert response.status_code == 403
    assert b'Unauthorized user ID' in response.data

@patch('app.auth.verify_id_token')
@patch('app.db.collection')
def test_create_drive_validation_error(mock_collection, mock_verify, client):
    mock_verify.return_value = {'uid': 'admin123'}
    
    mock_user_doc = MagicMock()
    mock_user_doc.exists = True
    mock_user_doc.to_dict.return_value = {'role': 'admin'}
    mock_collection.return_value.document.return_value.get.return_value = mock_user_doc

    # Empty payload should fail validation (which we will implement in app.py next)
    response = client.post('/create_drive', 
                           headers={'Authorization': 'Bearer mock_token'},
                           json={})
                           
    assert response.status_code == 400
    assert b'Validation Error' in response.data
