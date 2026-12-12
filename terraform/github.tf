locals {
  github_repository_name = "englia"
}

resource "github_actions_secret" "integration_test_token" {
  repository  = local.github_repository_name
  secret_name = "INTEGRATION_TEST_TOKEN"
  value       = random_password.integration_test_token.result
}

resource "github_dependabot_secret" "integration_test_token" {
  repository  = local.github_repository_name
  secret_name = "INTEGRATION_TEST_TOKEN"
  value       = random_password.integration_test_token.result
}
