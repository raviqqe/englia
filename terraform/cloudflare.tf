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

resource "cloudflare_api_token" "production" {
  name = "dictionary-production"

  policy {
    permission_groups = [
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Read"],
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Write"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Read"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Write"]
    ]
    resources = {
      "com.cloudflare.api.account.${local.cloudflare_account.id}"                                                  = "*"
      "com.cloudflare.edge.r2.bucket.${local.cloudflare_account.id}_default_${cloudflare_r2_bucket.production.id}" = "*"
    }
  }
}

resource "cloudflare_api_token" "staging" {
  name = "dictionary-staging"

  policy {
    permission_groups = [
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Read"],
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Write"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Read"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Write"]
    ]
    resources = {
      "com.cloudflare.api.account.${local.cloudflare_account.id}"                                               = "*"
      "com.cloudflare.edge.r2.bucket.${local.cloudflare_account.id}_default_${cloudflare_r2_bucket.staging.id}" = "*"
    }
  }
}
