resource "random_password" "api_access_token" {
  length  = 32
  special = false
}

resource "random_password" "integration_test_token" {
  length  = 32
  special = false
}
