data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.accounts[0]

  cloudflare_secrets = {
    OPENAI_API_KEY     = var.openai_api_key
    REVENUECAT_API_KEY = var.revenuecat_api_key
  }

  compatibility_date  = "2026-01-01"
  compatibility_flags = ["nodejs_compat"]

  cache_age = 604800

  api_expression = <<-EOT
    starts_with(http.request.uri.path, "/api/definitions") or
    starts_with(http.request.uri.path, "/api/descriptions") or
    starts_with(http.request.uri.path, "/api/og") or
    starts_with(http.request.uri.path, "/api/parts-of-speech") or
    starts_with(http.request.uri.path, "/api/suggestions") or
    starts_with(http.request.uri.path, "/api/variants") or
    starts_with(http.request.uri.path, "/api/wikipedia") or
    (http.request.uri.path.extension eq "data")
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

resource "cloudflare_zone_cache_reserve" "main" {
  zone_id = cloudflare_zone.main.id
  enabled = false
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
  name    = cloudflare_zone.main.zone
  content = cloudflare_pages_project.main.subdomain
  proxied = true
}

resource "cloudflare_record" "node" {
  zone_id = cloudflare_zone.main.id
  type    = "CNAME"
  name    = "node"
  content = "cname.vercel-dns.com"
  proxied = true
}

resource "cloudflare_record" "google" {
  zone_id = cloudflare_zone.main.id
  type    = "TXT"
  name    = cloudflare_zone.main.zone
  content = "google-site-verification=pvOEzbIEswYDjZAztI-x_MdGVdJxltyIZRoaAr8kVFs"
}

resource "cloudflare_record" "ezoic" {
  zone_id = cloudflare_zone.main.id
  type    = "TXT"
  name    = cloudflare_zone.main.zone
  // spell-checker: disable-next-line
  content = "ezoic-domain-verification=cJHw1Xigulu4sQIok93SLgtWn31f16"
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
    build_caching   = true
    build_command   = "cd .. && node --run build"
    destination_dir = "build/client"
    root_dir        = "remix"
  }

  deployment_configs {
    preview {
      environment_variables = module.staging_stack.cloudflare_environment_variables
      secrets               = merge(local.cloudflare_secrets, module.staging_stack.cloudflare_secrets)
      compatibility_date    = local.compatibility_date
      compatibility_flags   = local.compatibility_flags

      placement {
        mode = "smart"
      }
    }

    production {
      environment_variables = module.production_stack.cloudflare_environment_variables
      secrets               = merge(local.cloudflare_secrets, module.production_stack.cloudflare_secrets)
      compatibility_date    = local.compatibility_date
      compatibility_flags   = local.compatibility_flags

      placement {
        mode = "smart"
      }
    }
  }
}

resource "cloudflare_ruleset" "cache" {
  zone_id     = cloudflare_zone.main.id
  name        = "cache"
  description = "Cache rules"
  kind        = "zone"
  phase       = "http_request_cache_settings"

  rules {
    action      = "set_cache_settings"
    description = "Query API"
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

      cache_reserve {
        eligible = true
      }

      edge_ttl {
        mode = "respect_origin"
      }

      serve_stale {
        disable_stale_while_updating = false
      }
    }
  }

  rules {
    action      = "set_cache_settings"
    description = "Assets"
    enabled     = true
    expression  = <<-EOT
      http.request.uri.path.extension in {"css" "html" "js" "png" "svg" "txt" "webp" "woff" "woff2"}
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

      cache_reserve {
        eligible = true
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

resource "cloudflare_ruleset" "firewall" {
  zone_id     = cloudflare_zone.main.id
  name        = "firewall"
  description = "firewall"
  kind        = "zone"
  phase       = "http_request_firewall_custom"

  rules {
    action      = "block"
    description = "bot"
    enabled     = true
    // spell-checker: disable
    expression = <<-EOT
      (lower(http.user_agent) contains "awariobot") or
      (lower(http.user_agent) contains "bytespider") or
      (lower(http.user_agent) contains "dotbot") or
      (lower(http.user_agent) contains "semrushbot")
    EOT
    // spell-checker: enable
  }

  dynamic "rules" {
    for_each = toset([])

    content {
      action      = "challenge"
      description = "${rules.key} challenge"
      enabled     = true
      expression  = <<-EOT
        (ip.src.country eq "${rules.key}")
      EOT
    }
  }

  rules {
    action      = "challenge"
    description = "country"
    enabled     = true
    expression  = <<-EOT
      (ip.src.country eq "AR") or
      (ip.src.country eq "BR") or
      (ip.src.country eq "CN") or
      (ip.src.country eq "IN") or
      (ip.src.country eq "IQ") or
      (ip.src.country eq "JP") or
      (ip.src.country eq "MM") or
      (ip.src.country eq "MY") or
      (ip.src.country eq "RU") or
      (ip.src.country eq "SA") or
      (ip.src.country eq "SG") or
      (ip.src.country eq "TR") or
      (ip.src.country eq "UZ") or
      (ip.src.country eq "VE") or
      (ip.src.country eq "VN")
    EOT
  }
}

resource "cloudflare_ruleset" "rate_limit" {
  zone_id     = cloudflare_zone.main.id
  name        = "rate limit"
  description = "rate limit"
  kind        = "zone"
  phase       = "http_ratelimit"

  rules {
    action      = "block"
    description = "rate limit"
    enabled     = true
    expression  = <<-EOT
      starts_with(http.request.uri.path, "/api/antonyms") or
      starts_with(http.request.uri.path, "/api/examples") or
      starts_with(http.request.uri.path, "/api/synonyms")
    EOT

    ratelimit {
      characteristics     = ["cf.colo.id", "ip.src"]
      mitigation_timeout  = 10
      period              = 10
      requests_per_period = 5
      requests_to_origin  = false
    }
  }
}
