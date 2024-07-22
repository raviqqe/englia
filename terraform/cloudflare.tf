data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.accounts[0]

  cloudflare_secrets = {
    OPENAI_API_KEY = var.openai_api_key
  }

  api_expression = <<-EOT
    starts_with(http.request.uri.path, "/api/definitions") or
    starts_with(http.request.uri.path, "/api/descriptions") or
    starts_with(http.request.uri.path, "/api/og") or
    starts_with(http.request.uri.path, "/api/parts-of-speech") or
    starts_with(http.request.uri.path, "/api/suggestions") or
    starts_with(http.request.uri.path, "/api/variants") or
    starts_with(http.request.uri.path, "/api/wikipedia")
  EOT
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
  zone_id           = cloudflare_zone.main.id
  auto_update_model = true
  enable_js         = true
  fight_mode        = false
}

resource "cloudflare_record" "main" {
  zone_id = cloudflare_zone.main.id
  type    = "CNAME"
  name    = "englia.app"
  value   = cloudflare_pages_project.main.subdomain
  proxied = true
}

resource "cloudflare_record" "node" {
  zone_id = cloudflare_zone.main.id
  type    = "CNAME"
  name    = "node"
  value   = "cname.vercel-dns.com"
  proxied = true
}

resource "cloudflare_pages_domain" "main" {
  account_id   = local.cloudflare_account.id
  project_name = cloudflare_pages_project.main.name
  domain       = cloudflare_record.main.name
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
    build_caching   = true
    destination_dir = "next/.vercel/output/static"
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

resource "cloudflare_ruleset" "cache" {
  zone_id     = cloudflare_zone.main.id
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

resource "cloudflare_ruleset" "request_header" {
  zone_id     = cloudflare_zone.main.id
  name        = "request_header"
  description = "Disable compression"
  kind        = "zone"
  phase       = "http_request_late_transform"

  rules {
    action      = "rewrite"
    description = "Disable compression"
    expression  = local.api_expression
    enabled     = true

    action_parameters {
      headers {
        name      = "accept-encoding"
        operation = "set"
        value     = "identity"
      }
    }
  }
}

resource "cloudflare_ruleset" "response_compression" {
  zone_id     = cloudflare_zone.main.id
  name        = "response_compression"
  description = "Compress response"
  kind        = "zone"
  phase       = "http_response_compression"

  rules {
    action      = "compress_response"
    description = "Compress response"
    expression  = local.api_expression
    enabled     = true

    action_parameters {
      algorithms {
        name = "brotli"
      }

      algorithms {
        name = "gzip"
      }

      algorithms {
        name = "auto"
      }
    }
  }
}

resource "cloudflare_zone_cache_reserve" "example" {
  zone_id = cloudflare_zone.main.id
  enabled = true
}
