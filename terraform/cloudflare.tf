data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.accounts[0]
}

resource "cloudflare_pages_project" "main" {
  account_id        = local.cloudflare_account.id
  name              = "dictionary"
  production_branch = "main"

  source {
    type = "github"

    config {
      owner                         = "raviqqe"
      repo_name                     = "dictionary"
      production_branch             = "main"
      pr_comments_enabled           = true
      deployments_enabled           = true
      production_deployment_enabled = true
    }
  }

  build_config {
    build_command   = "npm ci && npm -ws run build && cd next && npx @cloudflare/next-on-pages@1"
    destination_dir = "next/.next"
  }

  deployment_configs {
    preview {
      environment_variables = module.staging_stack.cloudflare_environment_variables
      secrets               = module.staging_stack.cloudflare_secrets
    }

    production {
      environment_variables = module.production_stack.cloudflare_environment_variables
      secrets               = module.production_stack.cloudflare_secrets
    }
  }
}
