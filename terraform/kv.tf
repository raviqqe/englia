resource "cloudflare_workers_kv_namespace" "production" {
  account_id = data.cloudflare_accounts.main.id
  title      = "dictioanry-production"
}

resource "cloudflare_workers_kv_namespace" "staging" {
  account_id = data.cloudflare_accounts.main.id
  title      = "dictionary-staging"
}
