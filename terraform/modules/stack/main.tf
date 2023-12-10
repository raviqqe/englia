terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }

    vercel = {
      source  = "vercel/vercel"
      version = "~> 1.0"
    }
  }
}

data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.accounts[0]
}

resource "cloudflare_workers_kv_namespace" "main" {
  account_id = local.cloudflare_account.id
  title      = "dictioanry-${var.name}"
}

resource "cloudflare_r2_bucket" "main" {
  account_id = local.cloudflare_account.id
  name       = "dictioanry-${var.name}"
}

data "cloudflare_api_token_permission_groups" "all" {}

resource "cloudflare_api_token" "main" {
  name = "dictionary-${var.name}"

  policy {
    permission_groups = [
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Read"],
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Write"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Read"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Write"]
    ]
    resources = {
      "com.cloudflare.api.account.${local.cloudflare_account.id}"                                            = "*"
      "com.cloudflare.edge.r2.bucket.${local.cloudflare_account.id}_default_${cloudflare_r2_bucket.main.id}" = "*"
    }
  }
}

resource "vercel_project_environment_variable" "cloudflare_kv" {
  project_id = var.vercel_project_id
  key        = "CLOUDFLARE_KV_NAMESPACE"
  value      = cloudflare_workers_kv_namespace.main.title
  target     = var.vercel_target
}

resource "vercel_project_environment_variable" "cloudflare_r2" {
  project_id = var.vercel_project_id
  key        = "CLOUDFLARE_R2_BUCKET"
  value      = cloudflare_r2_bucket.main.name
  target     = var.vercel_target
}

resource "vercel_project_environment_variable" "cloudflare_api_token" {
  project_id = var.vercel_project_id
  key        = "CLOUDFLARE_API_TOKEN"
  value      = cloudflare_api_token.main.value
  target     = var.vercel_target
}
