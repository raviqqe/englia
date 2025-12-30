locals {
  serverless_function_region = "iad1"
  team_id                    = "team_ClFWxfDnm3kxpzyLlltcE5Ut"
  framework                  = "nextjs"
  install_command            = "cd .. && pnpm i --frozen-lockfile"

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
  name                     = "dictionary-node"
  root_directory           = "next-node"
  build_command            = "cd .. && node --run build -- -p @dictionary/next-node"
  function_default_regions = toset([local.serverless_function_region])
  install_command          = local.install_command
  team_id                  = local.team_id
  framework                = local.framework
  git_repository           = local.git_repository
  vercel_authentication    = local.vercel_authentication
  node_version             = "22.x"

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
