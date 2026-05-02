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

data "cloudflare_api_token_permission_groups_list" "account" {
  scope = "com.cloudflare.api.account"
}

data "cloudflare_api_token_permission_groups_list" "r2" {
  scope = "com.cloudflare.edge.r2.bucket"
}

locals {
  account_permission_groups = {
    for permission_group in data.cloudflare_api_token_permission_groups_list.account.result :
    permission_group.name => permission_group.id
  }

  r2_permission_groups = {
    for permission_group in data.cloudflare_api_token_permission_groups_list.r2.result :
    permission_group.name => permission_group.id
  }
}

resource "cloudflare_api_token" "main" {
  name = "dictionary-${var.name}"

  policies = [{
    effect = "allow"
    permission_groups = [
      { id = local.account_permission_groups["Workers KV Storage Read"] },
      { id = local.account_permission_groups["Workers KV Storage Write"] },
      { id = local.r2_permission_groups["Workers R2 Storage Bucket Item Read"] },
      { id = local.r2_permission_groups["Workers R2 Storage Bucket Item Write"] },
    ]
    resources = jsonencode({
      "com.cloudflare.api.account.${var.cloudflare_account_id}"                                            = "*"
      "com.cloudflare.edge.r2.bucket.${var.cloudflare_account_id}_default_${cloudflare_r2_bucket.main.id}" = "*"
    })
  }]
}
