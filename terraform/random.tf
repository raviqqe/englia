resource "random_password" "api_access_token" {
  length  = 32
  special = false
}

resource "random_password" "challenge_bypass_token" {
  length  = 32
  special = false
}
