locals {
  github_repository_name = "englia"
}

data "github_repository" "main" {
  name = local.github_repository_name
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

# TODO Enable this when the Terraform Cloud integration is fixed.
# https://github.com/integrations/terraform-provider-github/issues/667
#
#data "github_actions_public_key" "main" {
#  repository = local.github_repository_name
#}
#
#resource "github_actions_secret" "cloudflare" {
#  for_each = toset(
#    concat(
#      keys(module.staging_stack.cloudflare_environment_variables),
#      keys(module.staging_stack.cloudflare_secrets),
#    ),
#  )
#
#  repository      = local.github_repository_name
#  secret_name     = each.value
#  plaintext_value = "DEADBEEF"
#}
