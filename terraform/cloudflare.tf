data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.result[0]

  cloudflare_secrets = {
    OPENAI_API_KEY     = var.openai_api_key
    REVENUECAT_API_KEY = var.revenuecat_api_key
  }

  compatibility_date  = "2026-01-01"
  compatibility_flags = ["nodejs_compat"]

  cache_age = 7 * 24 * 3600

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

  challenged_countries = ["US"]
  trusted_countries    = ["AU", "BE", "CA", "DE", "DK", "FR", "GB", "HK", "IN", "JP", "NO", "UA", "US"]
}

resource "cloudflare_zone" "main" {
  account = {
    id = local.cloudflare_account.id
  }
  name = "englia.app"
}

resource "cloudflare_tiered_cache" "main" {
  zone_id = cloudflare_zone.main.id
  value   = "on"
}

resource "cloudflare_zone_cache_reserve" "main" {
  zone_id = cloudflare_zone.main.id
  value   = "off"
}

resource "cloudflare_bot_management" "main" {
  zone_id               = cloudflare_zone.main.id
  ai_bots_protection    = "block"
  auto_update_model     = true
  crawler_protection    = "enabled"
  enable_js             = true
  fight_mode            = true
  is_robots_txt_managed = true
  # TODO Enable this after its bug is fixed.
  # content_bots_protection = "block"

}

resource "cloudflare_dns_record" "main" {
  zone_id = cloudflare_zone.main.id
  type    = "CNAME"
  name    = cloudflare_zone.main.name
  content = cloudflare_pages_project.main.subdomain
  proxied = true
  ttl     = 1
}

resource "cloudflare_dns_record" "google" {
  zone_id = cloudflare_zone.main.id
  type    = "TXT"
  name    = cloudflare_zone.main.name
  content = "google-site-verification=pvOEzbIEswYDjZAztI-x_MdGVdJxltyIZRoaAr8kVFs"
  ttl     = 1
}

resource "cloudflare_dns_record" "ezoic" {
  zone_id = cloudflare_zone.main.id
  type    = "TXT"
  name    = cloudflare_zone.main.name
  // spell-checker: disable-next-line
  content = "ezoic-domain-verification=cJHw1Xigulu4sQIok93SLgtWn31f16"
  ttl     = 1
}

resource "cloudflare_pages_domain" "main" {
  account_id   = local.cloudflare_account.id
  project_name = cloudflare_pages_project.main.name
  name         = cloudflare_dns_record.main.name
}

resource "cloudflare_pages_project" "main" {
  account_id        = local.cloudflare_account.id
  name              = "dictionary"
  production_branch = "main"

  source = {
    type = "github"

    config = {
      owner                          = "raviqqe"
      repo_name                      = "dictionary"
      production_branch              = "main"
      pr_comments_enabled            = true
      production_deployments_enabled = true
    }
  }

  build_config = {
    build_caching   = true
    build_command   = "cd .. && node --run build"
    destination_dir = "build/client"
    root_dir        = "remix"
  }

  deployment_configs = {
    preview = {
      env_vars = merge(
        {
          for name, value in module.staging_stack.cloudflare_environment_variables :
          name => { type = "plain_text", value = value }
        },
        {
          for name, value in merge(local.cloudflare_secrets, module.staging_stack.cloudflare_secrets) :
          name => { type = "secret_text", value = value }
        },
      )
      compatibility_date  = local.compatibility_date
      compatibility_flags = local.compatibility_flags

      placement = {
        mode = "smart"
      }
    }

    production = {
      env_vars = merge(
        {
          for name, value in module.production_stack.cloudflare_environment_variables :
          name => { type = "plain_text", value = value }
        },
        {
          for name, value in merge(local.cloudflare_secrets, module.production_stack.cloudflare_secrets) :
          name => { type = "secret_text", value = value }
        },
      )
      compatibility_date  = local.compatibility_date
      compatibility_flags = local.compatibility_flags

      placement = {
        mode = "smart"
      }
    }
  }
}

resource "cloudflare_worker" "main" {
  account_id = local.cloudflare_account.id
  name       = "dictionary"
  logpush    = true
  observability = {
    enabled = false
  }
  subdomain = {
    enabled          = true
    previews_enabled = true
  }
}

resource "cloudflare_ruleset" "cache" {
  zone_id     = cloudflare_zone.main.id
  name        = "cache"
  description = "Cache rules"
  kind        = "zone"
  phase       = "http_request_cache_settings"

  rules = [
    {
      action      = "set_cache_settings"
      description = "Pages"
      enabled     = true
      expression  = <<-EOT
        starts_with(http.request.uri.path, "/definition") or
        starts_with(http.request.uri.path, "/synonym") or
        starts_with(http.request.uri.path, "/antonym")
      EOT

      action_parameters = {
        origin_error_page_passthru = true
        respect_strong_etags       = true

        browser_ttl = {
          mode = "respect_origin"
        }

        cache_key = {
          cache_deception_armor      = true
          ignore_query_strings_order = true
        }

        cache_reserve = {
          eligible = true
        }

        edge_ttl = {
          mode = "respect_origin"
        }

        serve_stale = {
          disable_stale_while_updating = true
        }
      }
    },
    {
      action      = "set_cache_settings"
      description = "Query API"
      enabled     = true
      expression  = local.api_expression

      action_parameters = {
        origin_error_page_passthru = true
        respect_strong_etags       = true

        browser_ttl = {
          mode = "respect_origin"
        }

        cache_key = {
          cache_deception_armor      = true
          ignore_query_strings_order = true
        }

        cache_reserve = {
          eligible = true
        }

        edge_ttl = {
          mode = "respect_origin"
        }

        serve_stale = {
          disable_stale_while_updating = false
        }
      }
    },
    {
      action      = "set_cache_settings"
      description = "Assets"
      enabled     = true
      expression  = <<-EOT
        http.request.uri.path.extension in {"css" "html" "js" "png" "svg" "txt" "webp" "woff" "woff2"}
      EOT

      action_parameters = {
        origin_error_page_passthru = true
        respect_strong_etags       = true

        browser_ttl = {
          mode    = "override_origin"
          default = local.cache_age
        }

        cache_key = {
          cache_deception_armor      = true
          ignore_query_strings_order = true
        }

        cache_reserve = {
          eligible = true
        }

        edge_ttl = {
          mode    = "override_origin"
          default = local.cache_age
        }

        serve_stale = {
          disable_stale_while_updating = false
        }
      }
    },
  ]
}

resource "cloudflare_ruleset" "cache_response" {
  zone_id     = cloudflare_zone.main.id
  name        = "cache response"
  description = "Cache response rules"
  kind        = "zone"
  phase       = "http_response_cache_settings"

  rules = [
    {
      action      = "set_cache_control"
      description = "Server errors"
      enabled     = true
      expression  = "http.response.code ge 500"

      action_parameters = {
        no_store = {
          operation = "set"
        }
      }
    },
  ]
}

resource "cloudflare_ruleset" "firewall" {
  zone_id     = cloudflare_zone.main.id
  name        = "firewall"
  description = "firewall"
  kind        = "zone"
  phase       = "http_request_firewall_custom"

  rules = concat(
    [
      {
        action      = "skip"
        description = "first-party sub-requests"
        enabled     = true
        expression  = "cf.worker.upstream_zone eq \"${cloudflare_zone.main.name}\""

        action_parameters = {
          ruleset  = "current"
          phases   = ["http_request_firewall_managed", "http_request_sbfm"]
          products = ["bic", "securityLevel", "uaBlock", "waf", "zoneLockdown"]
        }

        logging = {
          enabled = true
        }
      },
      {
        action      = "block"
        description = "bot"
        enabled     = true
        // spell-checker: disable
        expression = <<-EOT
          starts_with(lower(http.user_agent), "meta-") or
          (lower(http.user_agent) contains "ahrefs") or
          (lower(http.user_agent) contains "amzn") or
          (lower(http.user_agent) contains "awario") or
          (lower(http.user_agent) contains "bytespider") or
          (lower(http.user_agent) contains "dotbot") or
          (lower(http.user_agent) contains "meta-externalagent") or
          (lower(http.user_agent) contains "semrush") or
          (lower(http.user_agent) contains "yandex")
        EOT
        // spell-checker: enable
      },
    ],
    length(local.challenged_countries) == 0 ? [] : [
      {
        action      = "managed_challenge"
        description = "managed challenge for countries"
        enabled     = true
        expression  = "(ip.src.country in {${join(" ", [for country in local.challenged_countries : "\"${country}\""])}})"
      },
    ],
    length(local.trusted_countries) == 0 ? [] : [
      {
        action      = "challenge"
        description = "challenge for countries"
        enabled     = true
        expression  = "(not ip.src.country in {${join(" ", [for country in local.trusted_countries : "\"${country}\""])}})"
      },
    ],
  )
}

resource "cloudflare_ruleset" "rate_limit" {
  zone_id     = cloudflare_zone.main.id
  name        = "rate limit"
  description = "rate limit"
  kind        = "zone"
  phase       = "http_ratelimit"

  rules = [
    {
      action      = "block"
      description = "rate limit"
      enabled     = true
      expression  = <<-EOT
        starts_with(http.request.uri.path, "/api/antonyms") or
        starts_with(http.request.uri.path, "/api/examples") or
        starts_with(http.request.uri.path, "/api/synonyms")
      EOT

      ratelimit = {
        characteristics     = ["cf.colo.id", "ip.src"]
        mitigation_timeout  = 10
        period              = 10
        requests_per_period = 5
        requests_to_origin  = false
      }
    },
  ]
}
