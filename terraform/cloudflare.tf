data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.result[0]

  trusted_countries = ["AU", "BE", "CA", "DE", "DK", "GB", "HK", "IN", "JP", "NO", "UA", "US"]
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
  fight_mode            = false
  is_robots_txt_managed = true
  # TODO Enable this after its bug is fixed.
  # content_bots_protection = "block"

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
  # spell-checker: disable-next-line
  content = "ezoic-domain-verification=cJHw1Xigulu4sQIok93SLgtWn31f16"
  ttl     = 1
}

# TODO Define the worker project in Terraform.
resource "cloudflare_workers_custom_domain" "main" {
  account_id = local.cloudflare_account.id
  zone_id    = cloudflare_zone.main.id
  hostname   = cloudflare_zone.main.name
  service    = "dictionary"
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
          starts_with(lower(http.user_agent), "meta-") or
          (lower(http.user_agent) contains "ahrefs") or
          (lower(http.user_agent) contains "amzn") or
          (lower(http.user_agent) contains "awario") or
          (lower(http.user_agent) contains "baidu") or
          (lower(http.user_agent) contains "bytespider") or
          (lower(http.user_agent) contains "dotbot") or
          (lower(http.user_agent) contains "meta-externalagent") or
          (lower(http.user_agent) contains "rednote-websearch-bot") or
          (lower(http.user_agent) contains "semrush") or
          (lower(http.user_agent) contains "yandex") or
          (lower(http.user_agent) eq "pc")
        EOT
        // spell-checker: enable
      },
      {
        action      = "block"
        description = "referrer"
        enabled     = true
        // spell-checker: disable
        expression = <<-EOT
          (http.referer wildcard "http*://aocr.org/*") or
          (http.referer wildcard "http*://*.aocr.org/*")
        EOT
        // spell-checker: enable
      },
    ],
    length(local.trusted_countries) == 0 ? [] : [
      {
        action      = "managed_challenge"
        description = "managed challenge for countries"
        enabled     = true
        expression  = <<-EOT
          (not ip.src.country in {${join(" ", [for country in local.trusted_countries : "\"${country}\""])}}) and
          not starts_with(http.request.uri.path, "/api/")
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
