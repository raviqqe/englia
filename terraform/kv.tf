resource "cloudflare_workers_kv_namespace" "production" {
  account_id = "f037e56e89293a057740de681ac9abbe"
  title      = "production"
}

resource "cloudflare_workers_kv_namespace" "staging" {
  account_id = "f037e56e89293a057740de681ac9abbe"
  title      = "staging"
}
