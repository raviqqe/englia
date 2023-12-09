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
      data.cloudflare_api_token_permission_groups.all.account["Workers R2 Storage"],
    ]
    resources = {
      "com.cloudflare.api.account.${local.cloudflare_account.id}" = "*"
    }
  }
}

output "foo" {
  value = cloudflare_r2_bucket.id
}
resource "cloudflare_api_token" "production" {
  name = "dictionary-production"

  policy {
    permission_groups = [
      data.cloudflare_api_token_permission_groups.all.account["Workers R2 Storage"],
    ]
    resources = {
      "com.cloudflare.api.account.${local.cloudflare_account.id}" = "*"
    }
  }
}
