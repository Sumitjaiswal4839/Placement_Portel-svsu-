import pytest
from unittest.mock import patch, MagicMock

# Mock firebase_admin before importing app
with patch('firebase_admin.initialize_app'), patch('firebase_admin.credentials.Certificate'), patch('firebase_admin.firestore.client'), patch('firebase_admin.storage.bucket'):
    from app import app


@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client


@patch('app.auth.verify_id_token')
def test_save_ai_score_validation_error(mock_verify, client):
    # Auth returns same uid
    mock_verify.return_value = {'uid': 'student1'}

    # Missing uid in payload should cause validation error
    response = client.post('/save_ai_score', headers={'Authorization': 'Bearer mock_token'}, json={})
    assert response.status_code == 400
    assert b'Validation Error' in response.data
