output "cloudflare_environment_variables" {
  value = {}
}

output "cloudflare_secrets" {
  value = {
    CLOUDFLARE_API_TOKEN            = cloudflare_api_token.main_v5.value
    CLOUDFLARE_R2_SECRET_ACCESS_KEY = sha256(cloudflare_api_token.main_v5.value)
    // Currently, we put those non-secrets in secrets to circumvent the limitation
    // incurred by the `wrangler.toml` file.
    CLOUDFLARE_ACCOUNT_ID       = var.cloudflare_account_id
    CLOUDFLARE_KV_NAMESPACE_ID  = cloudflare_workers_kv_namespace.main.id
    CLOUDFLARE_R2_BUCKET        = cloudflare_r2_bucket.main.name
    CLOUDFLARE_R2_ACCESS_KEY_ID = cloudflare_api_token.main_v5.id
  }
}

output "cloudflare_kv_namespace_id" {
  value = cloudflare_workers_kv_namespace.main.id
}
