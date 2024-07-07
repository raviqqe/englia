locals {
  fake_secret = "DEADBEEF"
}

data "github_repository" "main" {
  name = "dictionary"
}

resource "github_actions_secret" "example_secret" {
  for_each = [
    "CLOUDFLARE_ACCOUNT_ID",
    "CLOUDFLARE_KV_NAMESPACE_ID",
    "CLOUDFLARE_R2_BUCKET",
    "CLOUDFLARE_R2_ACCESS_KEY_ID",
    "CLOUDFLARE_API_TOKEN",
    "CLOUDFLARE_R2_SECRET_ACCESS_KEY",
  ]

  repository      = data.github_repository.main.name
  secret_name     = each.value
  plaintext_value = local.fake_secret
}
