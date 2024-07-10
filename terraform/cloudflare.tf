data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.accounts[0]

  cloudflare_secrets = {
    OPENAI_API_KEY = var.openai_api_key
  }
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
    build_command   = "npm -ws run build && cd next && npm run build:cloudflare"
    destination_dir = "next/.vercel/output/static"
  }

  deployment_configs {
    preview {
      environment_variables = module.staging_stack.cloudflare_environment_variables
      secrets               = merge(local.cloudflare_secrets, module.staging_stack.cloudflare_secrets)
      compatibility_flags   = ["nodejs_compat"]
    }

    production {
      environment_variables = module.production_stack.cloudflare_environment_variables
      secrets               = merge(local.cloudflare_secrets, module.production_stack.cloudflare_secrets)
      compatibility_flags   = ["nodejs_compat"]
    }
  }
}

resource "cloudflare_zone" "main" {
  account_id = local.cloudflare_account.id
  zone       = "englia.app"
}

resource "cloudflare_tiered_cache" "main" {
  zone_id    = cloudflare_zone.main.id
  cache_type = "smart"
}

resource "cloudflare_bot_management" "main" {
  zone_id           = local.cloudflare_zone.id
  auto_update_model = true
  enable_js         = true
  fight_mode        = true
}
