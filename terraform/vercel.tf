locals {
  serverless_function_region = "iad1"
  team_id                    = "team_CtXFKulhRPYZlIl3yKDuVQ5l"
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
  build_command              = "cd .. && npm --workspace @dictionary/domain --workspace @dictionary/wiktionary --workspace @dictionary/application --workspace @dictionary/next run build"
  install_command            = local.install_command
  serverless_function_region = local.serverless_function_region
  team_id                    = local.team_id
  framework                  = local.framework
  git_repository             = local.git_repository
  vercel_authentication      = local.vercel_authentication
}

resource "vercel_project_domain" "main" {
  project_id = vercel_project.main.id
  domain     = "englia.app"
}


resource "vercel_project_domain" "deprecated" {
  for_each   = toset(["www.englia.app", "code2d.org", "dictionary.code2d.org"])
  project_id = vercel_project.main.id
  domain     = each.value
  redirect   = vercel_project_domain.main.domain
}

resource "vercel_project" "node" {
  name                       = "dictionary-node"
  root_directory             = "next-node"
  build_command              = "cd .. && npm --workspace @dictionary/domain --workspace @dictionary/wiktionary --workspace @dictionary/application --workspace @dictionary/next-node run build"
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
