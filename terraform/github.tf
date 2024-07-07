locals {
  github_repository_name = "dictionary"
}

data "github_repository" "main" {
  name = local.github_repository_name
}

data "github_actions_public_key" "main" {
  repository = local.github_repository_name
}

resource "github_actions_secret" "cloudflare" {
  for_each = toset(
    concat(
      keys(module.staging_stack.cloudflare_environment_variables),
      keys(module.staging_stack.cloudflare_secrets),
    ),
  )

  repository      = local.github_repository_name
  secret_name     = each.value
  plaintext_value = "DEADBEEF"
}
