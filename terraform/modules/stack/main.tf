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

resource "cloudflare_workers_kv_namespace" "main" {
  account_id = var.cloudflare_account_id
  title      = "dictioanry-${var.name}"
}

resource "cloudflare_r2_bucket" "main" {
  account_id = var.cloudflare_account_id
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
      "com.cloudflare.api.account.${var.cloudflare_account_id}"                                            = "*"
      "com.cloudflare.edge.r2.bucket.${var.cloudflare_account_id}_default_${cloudflare_r2_bucket.main.id}" = "*"
    }
  }
}
