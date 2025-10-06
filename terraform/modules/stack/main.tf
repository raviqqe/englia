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

data "cloudflare_account_api_token_permission_groups_list" "all" {
  account_id = var.cloudflare_account_id
}

resource "cloudflare_api_token" "main" {
  name = "dictionary-${var.name}"

  policies = [{
    permission_groups = [
      data.cloudflare_account_api_token_permission_groups.all.result["Workers KV Storage Read"],
      data.cloudflare_account_api_token_permission_groups.all.result["Workers KV Storage Write"],
      data.cloudflare_account_api_token_permission_groups.all.result["Workers R2 Storage Bucket Item Read"],
      data.cloudflare_account_api_token_permission_groups.all.result["Workers R2 Storage Bucket Item Write"]
    ]
    resources = {
      "com.cloudflare.api.account.${var.cloudflare_account_id}"                                            = "*"
      "com.cloudflare.edge.r2.bucket.${var.cloudflare_account_id}_default_${cloudflare_r2_bucket.main.id}" = "*"
    }
  }]
}
