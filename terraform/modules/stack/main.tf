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
  // spell-checker: disable-next-line
  title = "dictioanry-${var.name}"
}

resource "cloudflare_r2_bucket" "main" {
  account_id = var.cloudflare_account_id
  // spell-checker: disable-next-line
  name = "dictioanry-${var.name}"
}

data "cloudflare_api_token_permission_groups_list" "all" {
  scope = "com.cloudflare.api.account.zone"
}

locals {
  permission_groups = {
    for item in data.cloudflare_api_token_permission_groups_list.all.result :
    item.name => item.id
  }
}

resource "cloudflare_api_token" "main" {
  name = "dictionary-${var.name}"

  policies = [{
    effect = "allow"
    permission_groups = [
      { id = local.permission_groups["Workers KV Storage Read"] },
      { id = local.permission_groups["Workers KV Storage Write"] },
      { id = local.permission_groups["Workers R2 Storage Bucket Item Read"] },
      { id = local.permission_groups["Workers R2 Storage Bucket Item Write"] }
    ]
    resources = {
      "com.cloudflare.api.account.${var.cloudflare_account_id}"                                            = "*"
      "com.cloudflare.edge.r2.bucket.${var.cloudflare_account_id}_default_${cloudflare_r2_bucket.main.id}" = "*"
    }
  }]
}
