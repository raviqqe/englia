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
  value      = cloudflare_wokers_kv_namespace.production.name
  target     = ["production"]
}

resource "vercel_project_environment_variable" "cloudflare_kv_staging" {
  project_id = vercel_project.main.id
  key        = "CLOUDFLARE_KV_NAMESPACE"
  value      = cloudflare_wokers_kv_namespace.staging.name
  target     = ["preview", "development"]
}
