terraform {
  required_providers {
    cloudflare = {
      source = "cloudflare/cloudflare"
    }

    vercel = {
      source = "vercel/vercel"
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

data "cloudflare_api_token_permission_groups_list" "all" {}

locals {
  cloudflare_permission_groups = {
    for name, ids in {
      for g in data.cloudflare_api_token_permission_groups_list.all.result : g.name => g.id...
    } : name => ids[0]
  }
}

resource "cloudflare_api_token" "main_v5" {
  name = "dictionary-${var.name}"

  policies = [{
    effect = "allow"
    permission_groups = [
      { id = local.cloudflare_permission_groups["Workers KV Storage Read"] },
      { id = local.cloudflare_permission_groups["Workers KV Storage Write"] },
      { id = local.cloudflare_permission_groups["Workers R2 Storage Bucket Item Read"] },
      { id = local.cloudflare_permission_groups["Workers R2 Storage Bucket Item Write"] }
    ]
    resources = jsonencode({
      "com.cloudflare.api.account.${var.cloudflare_account_id}"                                            = "*"
      "com.cloudflare.edge.r2.bucket.${var.cloudflare_account_id}_default_${cloudflare_r2_bucket.main.id}" = "*"
    })
  }]
}
