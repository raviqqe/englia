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

resource "vercel_project_domain" "englia_app" {
  project_id = vercel_project.main.id
  domain     = "englia.app"

  redirect             = vercel_project_domain.example.domain
  redirect_status_code = 307
}


resource "vercel_project_domain" "englia_app" {
  for_each   = ["www.englia.app", "code2d.org", "dictionary.code2d.org"]
  project_id = vercel_project.main.id
  domain     = each.value

  redirect             = vercel_project_domain.englia_app.domain
  redirect_status_code = 307
}
