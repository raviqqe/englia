output "cloudflare_api_token" {
  value = cloudflare_api_token.main.value
}

output "cloudflare_r2_access_key_id" {
  value = cloudflare_api_token.main.id
}

output "cloudflare_r2_secret_access_key" {
  value     = sha256(cloudflare_api_token.main.value)
  sensitive = true
}
