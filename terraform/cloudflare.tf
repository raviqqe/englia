data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.result[0]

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

  challenged_countries = []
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
  zone_id           = cloudflare_zone.main.id
  auto_update_model = true
  enable_js         = true
  fight_mode        = false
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

# Placeholder script. The actual code, bindings, compatibility settings, and
# placement are managed by Workers Builds via `remix/wrangler.toml`. The
# repository connection and build command for Workers Builds must be wired up
# once in the Cloudflare dashboard (the Terraform provider does not expose
# Workers Builds Git integration as of v5.19.1: see
# https://github.com/cloudflare/terraform-provider-cloudflare/issues/6924).
resource "cloudflare_workers_script" "main" {
  account_id  = local.cloudflare_account.id
  script_name = "dictionary"
  main_module = "worker.js"
  content     = "export default { fetch: () => new Response('Initializing.', { status: 503 }) };"

  lifecycle {
    ignore_changes = [
      content,
      content_file,
      content_sha256,
      main_module,
      body_part,
      bindings,
      assets,
      compatibility_date,
      compatibility_flags,
      placement,
      observability,
      migrations,
      keep_assets,
      keep_bindings,
    ]
  }
}

resource "cloudflare_workers_custom_domain" "main" {
  account_id = local.cloudflare_account.id
  zone_id    = cloudflare_zone.main.id
  hostname   = cloudflare_zone.main.name
  service    = cloudflare_workers_script.main.script_name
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

resource "cloudflare_ruleset" "firewall" {
  zone_id     = cloudflare_zone.main.id
  name        = "firewall"
  description = "firewall"
  kind        = "zone"
  phase       = "http_request_firewall_custom"

  rules = concat(
    [
      {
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
      },
    ],
    [
      for country in local.challenged_countries : {
        action      = "challenge"
        description = "${country} challenge"
        enabled     = true
        expression  = "(ip.src.country eq \"${country}\")"
      }
    ],
    [
      {
        action      = "challenge"
        description = "country"
        enabled     = true
        expression  = <<-EOT
          (
            ip.src.country ne "AU" and
            ip.src.country ne "BE" and
            ip.src.country ne "CA" and
            ip.src.country ne "DE" and
            ip.src.country ne "DK" and
            ip.src.country ne "FR" and
            ip.src.country ne "GB" and
            ip.src.country ne "HK" and
            ip.src.country ne "IN" and
            ip.src.country ne "JP" and
            ip.src.country ne "NO" and
            ip.src.country ne "UA" and
            ip.src.country ne "US"
          )
        EOT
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
