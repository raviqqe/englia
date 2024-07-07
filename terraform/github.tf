data "github_repository" "main" {
  name = "dictionary"
}

locals {
  github_repository = data.github_repository.main.repo_id
}

resource "github_actions_secret" "cloudflare" {
  for_each = toset(
    concat(
      keys(module.staging_stack.cloudflare_environment_variables),
      keys(module.staging_stack.cloudflare_secrets),
    ),
  )

  repository      = local.github_repository
  secret_name     = each.value
  plaintext_value = "DEADBEEF"
}
