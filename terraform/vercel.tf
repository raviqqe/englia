resource "vercel_project" "main" {
  name                       = "dictionary"
  framework                  = "nextjs"
  serverless_function_region = "iad1"
  team_id                    = "team_CtXFKulhRPYZlIl3yKDuVQ5l"

  git_repository = {
    type              = "github"
    repo              = "raviqqe/dictionary"
    production_branch = "main"
  }

  vercel_authentication = {
    deployment_type = "standard_protection"
  }
}

resource "vercel_project_environment_variable" "cloudflare_kv_production" {
  project_id = vercel_project.main.id
  key        = "CLOUDFLARE_KV_NAMESPACE"
  value      = cloudflare_workers_kv_namespace.production.title
  target     = ["production"]
}

resource "vercel_project_environment_variable" "cloudflare_kv_staging" {
  project_id = vercel_project.main.id
  key        = "CLOUDFLARE_KV_NAMESPACE"
  value      = cloudflare_workers_kv_namespace.staging.title
  target     = ["preview", "development"]
}

resource "vercel_project_environment_variable" "cloudflare_r2_production" {
  project_id = vercel_project.main.id
  key        = "CLOUDFLARE_R2_BUCKET"
  value      = cloudflare_r2_bucket.production.name
  target     = ["production"]
}

resource "vercel_project_environment_variable" "cloudflare_r2_staging" {
  project_id = vercel_project.main.id
  key        = "CLOUDFLARE_R2_BUCKET"
  value      = cloudflare_r2_bucket.staging.name
  target     = ["preview", "development"]
}

resource "vercel_project_environment_variable" "cloudflare_api_token_production" {
  project_id = vercel_project.main.id
  key        = "CLOUDFLARE_API_TOKEN"
  value      = cloudflare_api_token.production.value
  target     = ["production"]
}

resource "vercel_project_environment_variable" "cloudflare_api_token_staging" {
  project_id = vercel_project.main.id
  key        = "CLOUDFLARE_API_TOKEN"
  value      = cloudflare_api_token.staging.value
  target     = ["preview", "development"]
}
