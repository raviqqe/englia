locals {
  cache_age = 604800
}

resource "cloudflare_zone" "remix" {
  account_id = local.cloudflare_account.id
  zone       = "remix.englia.app"
}

resource "cloudflare_tiered_cache" "remix" {
  zone_id    = cloudflare_zone.remix.id
  cache_type = "smart"
}

resource "cloudflare_zone_cache_reserve" "remix" {
  zone_id = cloudflare_zone.remix.id
  enabled = true
}

resource "cloudflare_bot_management" "remix" {
  zone_id           = cloudflare_zone.remix.id
  auto_update_model = true
  enable_js         = true
  fight_mode        = false
}

resource "cloudflare_record" "remix" {
  zone_id = cloudflare_zone.remix.id
  type    = "CNAME"
  name    = cloudflare_zone.remix.zone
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
      compatibility_flags   = ["nodejs_compat"]

      placement {
        mode = "smart"
      }
    }

    production {
      environment_variables = module.production_stack.cloudflare_environment_variables
      secrets               = merge(local.cloudflare_secrets, module.production_stack.cloudflare_secrets)
      compatibility_flags   = ["nodejs_compat"]

      placement {
        mode = "smart"
      }
    }
  }
}

resource "cloudflare_ruleset" "api" {
  zone_id     = cloudflare_zone.remix.id
  name        = "cache"
  description = "API routes"
  kind        = "zone"
  phase       = "http_request_cache_settings"

  rules {
    action      = "set_cache_settings"
    description = "API routes"
    enabled     = true
    expression  = local.api_expression

    action_parameters {
      origin_error_page_passthru = true
      respect_strong_etags       = true

      browser_ttl {
        mode = "respect_origin"
      }

      cache_key {
        cache_deception_armor      = true
        ignore_query_strings_order = true
      }

      edge_ttl {
        mode = "respect_origin"
      }

      serve_stale {
        disable_stale_while_updating = false
      }
    }
  }
}

resource "cloudflare_ruleset" "asset_cache" {
  zone_id     = cloudflare_zone.remix.id
  name        = "asset_cache"
  description = "Asset routes"
  kind        = "zone"
  phase       = "http_request_cache_settings"

  rules {
    action      = "set_cache_settings"
    description = "Asset routes"
    enabled     = true
    expression  = <<-EOT
      http.request.uri.path.extension in {"png" "svg" "webp" "woff2"}
    EOT

    action_parameters {
      origin_error_page_passthru = true
      respect_strong_etags       = true

      browser_ttl {
        mode    = "override_origin"
        default = local.cache_age
      }

      cache_key {
        cache_deception_armor      = true
        ignore_query_strings_order = true
      }

      edge_ttl {
        mode    = "override_origin"
        default = local.cache_age
      }

      serve_stale {
        disable_stale_while_updating = false
      }
    }
  }
}
