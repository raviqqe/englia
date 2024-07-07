locals {
  serverless_function_region = "iad1"
  team_id                    = "team_ClFWxfDnm3kxpzyLlltcE5Ut"
  framework                  = "nextjs"
  install_command            = "cd .. && npm ci"

  git_repository = {
    type              = "github"
    repo              = "raviqqe/dictionary"
    production_branch = "main"
  }

  vercel_authentication = {
    deployment_type = "standard_protection"
  }
}

resource "vercel_project" "main" {
  name                       = "dictionary"
  root_directory             = "next"
  build_command              = "cd .. && npm -ws run build"
  install_command            = local.install_command
  serverless_function_region = local.serverless_function_region
  team_id                    = local.team_id
  framework                  = local.framework
  git_repository             = local.git_repository
  vercel_authentication      = local.vercel_authentication
}

resource "vercel_project" "node" {
  name                       = "dictionary-node"
  root_directory             = "next-node"
  build_command              = "cd .. && npm --workspace @dictionary/domain --workspace @dictionary/http --workspace @dictionary/wiktionary --workspace @dictionary/application --workspace @dictionary/next-node run build"
  install_command            = local.install_command
  serverless_function_region = local.serverless_function_region
  team_id                    = local.team_id
  framework                  = local.framework
  git_repository             = local.git_repository
  vercel_authentication      = local.vercel_authentication
}

resource "vercel_project_domain" "node" {
  project_id = vercel_project.node.id
  domain     = "node.englia.app"
}
