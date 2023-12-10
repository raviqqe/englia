resource "vercel_project" "main" {
  name      = "dictionary"
  framework = "nextjs"

  git_repository = {
    type = "github"
    repo = "raviqqe/dictionary"
  }
}
