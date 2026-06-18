def test_health_check(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_login(client, test_user):
    response = client.post(
        "/api/v1/auth/login",
        json={"username": "testuser", "password": "password123"}
    )
    assert response.status_code == 200
    assert "access_token" in response.json()

def test_create_product(client, auth_headers):
    response = client.post(
        "/api/v1/products",
        headers=auth_headers,
        json={
            "name": "Test Product",
            "sku": "TEST-123",
            "price": 99.99,
            "stock": 10
        }
    )
    assert response.status_code == 201
    assert response.json()["name"] == "Test Product"

def test_unauthorized_access(client):
    response = client.get("/api/v1/products")
    assert response.status_code == 401
