data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.accounts[0]
}

resource "cloudflare_workers_kv_namespace" "production" {
  account_id = local.cloudflare_account.id
  title      = "dictioanry-production"
}

resource "cloudflare_workers_kv_namespace" "staging" {
  account_id = local.cloudflare_account.id
  title      = "dictionary-staging"
}

resource "cloudflare_r2_bucket" "production" {
  account_id = local.cloudflare_account.id
  name       = "dictioanry-production"
}

resource "cloudflare_r2_bucket" "staging" {
  account_id = local.cloudflare_account.id
  name       = "dictionary-staging"
}

data "cloudflare_api_token_permission_groups" "all" {}

resource "cloudflare_api_token" "main" {
  name = "dictionary"

  policy {
    permission_groups = [
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Read"],
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Write"],
      data.cloudflare_api_token_permission_groups.all.account["Workers R2 Storage Read"],
      data.cloudflare_api_token_permission_groups.all.account["Workers R2 Storage Write"],
    ]
    resources = {
      "com.cloudflare.api.account.${local.cloudflare_account.id}" = "*"
    }
  }
}

output "staging_kv_namespace_id" {
  value = cloudflare_workers_kv_namespace.staging.id
}

output "staging_bucket_id" {
  value = cloudflare_r2_bucket.staging.id
}
