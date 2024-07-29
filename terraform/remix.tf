resource "cloudflare_record" "remix" {
  zone_id = cloudflare_zone.main.id
  type    = "CNAME"
  name    = "remix.${cloudflare_zone.main.zone}"
  value   = cloudflare_pages_project.remix.subdomain
  proxied = true
}

resource "cloudflare_pages_domain" "remix" {
  account_id   = local.cloudflare_account.id
  project_name = cloudflare_pages_project.remix.name
  domain       = cloudflare_record.remix.name
}

resource "cloudflare_pages_project" "remix" {
  account_id        = local.cloudflare_account.id
  name              = "dictionary-remix"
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
    build_command   = "(cd .. && npm ci && npm -ws run build) && npm run build"
    build_caching   = true
    root_dir        = "remix"
    destination_dir = "build/client"
  }

  deployment_configs {
    preview {
      environment_variables = module.staging_stack.cloudflare_environment_variables
      secrets               = merge(local.cloudflare_secrets, module.staging_stack.cloudflare_secrets)
      compatibility_flags   = local.remix_compatibility_flags

      placement {
        mode = "smart"
      }

      kv_namespaces = {
        KV = module.staging_stack.cloudflare_kv_namespace_id
      }
    }

    production {
      environment_variables = module.production_stack.cloudflare_environment_variables
      secrets               = merge(local.cloudflare_secrets, module.production_stack.cloudflare_secrets)
      compatibility_flags   = local.remix_compatibility_flags

      placement {
        mode = "smart"
      }

      kv_namespaces = {
        KV = module.production_stack.cloudflare_kv_namespace_id
      }
    }
  }
}
