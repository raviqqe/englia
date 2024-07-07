data "github_repository" "main" {
  name = "dictionary"
}

resource "github_actions_secret" "example_secret" {
  repository      = data.github_repository.main.name
  secret_name     = ""
  plaintext_value = var.some_secret_string
}
