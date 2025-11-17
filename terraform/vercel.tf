locals {
  serverless_function_region = "iad1"
  team_id                    = "team_ClFWxfDnm3kxpzyLlltcE5Ut"

  git_repository = {
    type              = "github"
    repo              = "raviqqe/dictionary"
    production_branch = "main"
  }

  vercel_authentication = {
    deployment_type = "standard_protection"
  }
}

resource "vercel_project" "node" {
  build_command              = "node --run build -- -p @dictionary/next-node"
  framework                  = "nextjs"
  name                       = "dictionary-node"
  output_directory           = "next-node/dist"
  serverless_function_region = local.serverless_function_region
  team_id                    = local.team_id
  git_repository             = local.git_repository
  vercel_authentication      = local.vercel_authentication

  resource_config = {
    function_default_cpu_type = null
  }
}

resource "vercel_project_domain" "node" {
  project_id = vercel_project.node.id
  domain     = "node.englia.app"
}

resource "vercel_project_environment_variable" "corepack" {
  project_id = vercel_project.node.id
  key        = "ENABLE_EXPERIMENTAL_COREPACK"
  value      = "1"
  target     = ["production", "preview", "development"]
}
