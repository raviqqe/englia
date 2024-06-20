locals {
  serverless_function_region = "iad1"
  team_id                    = "team_CtXFKulhRPYZlIl3yKDuVQ5l"
  framework                  = "nextjs"
  root_directory             = "next"
  build_command              = "cd .. && npm -ws run build"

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
  serverless_function_region = local.serverless_function_region
  team_id                    = local.team_id
  framework                  = local.framework
  root_directory             = local.root_directory
  build_command              = local.build_command
  git_repository             = local.github_repository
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
  serverless_function_region = local.serverless_function_region
  team_id                    = local.team_id
  framework                  = local.framework
  root_directory             = local.root_directory
  build_command              = local.build_command
  git_repository             = local.github_repository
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
