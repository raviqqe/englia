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
}
