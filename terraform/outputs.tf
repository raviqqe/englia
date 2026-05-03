# Build-time variables consumed by the Vite bundle. Set these in the
# Cloudflare Workers Builds "Variables and Secrets" panel for the
# `dictionary` Worker so they are available during `wrangler deploy`.
output "cloudflare_secrets" {
  sensitive = true
  value = merge(
    {
      OPENAI_API_KEY     = var.openai_api_key
      REVENUECAT_API_KEY = var.revenuecat_api_key
    },
    module.production_stack.cloudflare_secrets,
  )
}
