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
