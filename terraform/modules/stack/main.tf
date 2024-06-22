terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }

    vercel = {
      source  = "vercel/vercel"
      version = "~> 1.0"
    }
  }
}

resource "cloudflare_workers_kv_namespace" "main" {
  account_id = var.cloudflare_account_id
  title      = "dictioanry-${var.name}"
}

resource "cloudflare_r2_bucket" "main" {
  account_id = var.cloudflare_account_id
  name       = "dictioanry-${var.name}"
}

data "cloudflare_api_token_permission_groups" "all" {}

resource "cloudflare_api_token" "main" {
  name = "dictionary-${var.name}"

  policy {
    permission_groups = [
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Read"],
      data.cloudflare_api_token_permission_groups.all.account["Workers KV Storage Write"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Read"],
      data.cloudflare_api_token_permission_groups.all.r2["Workers R2 Storage Bucket Item Write"]
    ]
    resources = {
      "com.cloudflare.api.account.${var.cloudflare_account_id}"                                            = "*"
      "com.cloudflare.edge.r2.bucket.${var.cloudflare_account_id}_default_${cloudflare_r2_bucket.main.id}" = "*"
    }
  }
}

resource "vercel_project_environment_variable" "cloudflare_account_id" {
  project_id = var.vercel_project_id
  target     = var.vercel_target
  key        = "CLOUDFLARE_ACCOUNT_ID"
  value      = var.cloudflare_account_id
}

resource "vercel_project_environment_variable" "cloudflare_kv_namespace_id" {
  project_id = var.vercel_project_id
  target     = var.vercel_target
  key        = "CLOUDFLARE_KV_NAMESPACE_ID"
  value      = cloudflare_workers_kv_namespace.main.id
}

resource "vercel_project_environment_variable" "cloudflare_r2_bucket" {
  project_id = var.vercel_project_id
  target     = var.vercel_target
  key        = "CLOUDFLARE_R2_BUCKET"
  value      = cloudflare_r2_bucket.main.name
}

resource "vercel_project_environment_variable" "cloudflare_api_token" {
  project_id = var.vercel_project_id
  target     = var.vercel_target
  key        = "CLOUDFLARE_API_TOKEN"
  value      = cloudflare_api_token.main.value
}

resource "vercel_project_environment_variable" "cloudflare_r2_access_key_id" {
  project_id = var.vercel_project_id
  target     = var.vercel_target
  key        = "CLOUDFLARE_R2_ACCESS_KEY_ID"
  value      = cloudflare_api_token.main.id
}

resource "vercel_project_environment_variable" "cloudflare_r2_secret_access_key" {
  project_id = var.vercel_project_id
  target     = var.vercel_target
  key        = "CLOUDFLARE_R2_SECRET_ACCESS_KEY"
  value      = sha256(cloudflare_api_token.main.value)
}

resource "cloudflare_pages_project" "main" {
  account_id        = "f037e56e89293a057740de681ac9abbe"
  name              = "this-is-my-project-01"
  production_branch = "main"

  source {
    type = "github"
    config {
      owner                         = "cloudflare"
      repo_name                     = "ninjakittens"
      production_branch             = "main"
      pr_comments_enabled           = true
      deployments_enabled           = true
      production_deployment_enabled = true
      preview_deployment_setting    = "custom"
      preview_branch_includes       = ["dev", "preview"]
      preview_branch_excludes       = ["main", "prod"]
    }
  }

  build_config {
    build_command       = "npm run build"
    destination_dir     = "build"
    root_dir            = ""
    web_analytics_tag   = "cee1c73f6e4743d0b5e6bb1a0bcaabcc"
    web_analytics_token = "021e1057c18547eca7b79f2516f06o7x"
  }

  deployment_configs {
    preview {
      environment_variables = {
        ENVIRONMENT = "preview"
      }
      secrets = {
        TURNSTILE_SECRET = "1x0000000000000000000000000000000AA"
      }
      kv_namespaces = {
        KV_BINDING = "5eb63bbbe01eeed093cb22bb8f5acdc3"
      }
      durable_object_namespaces = {
        DO_BINDING = "5eb63bbbe01eeed093cb22bb8f5acdc3"
      }
      r2_buckets = {
        R2_BINDING = "some-bucket"
      }
      d1_databases = {
        D1_BINDING = "445e2955-951a-4358-a35b-a4d0c813f63"
      }
      compatibility_date  = "2022-08-15"
      compatibility_flags = ["nodejs_compat"]
    }
    production {
      environment_variables = {
        ENVIRONMENT = "production"
        OTHER_VALUE = "other value"
      }
      secrets = {
        TURNSTILE_SECRET       = "1x0000000000000000000000000000000AA"
        TURNSTILE_INVIS_SECRET = "2x0000000000000000000000000000000AA"
      }
      kv_namespaces = {
        KV_BINDING_1 = "5eb63bbbe01eeed093cb22bb8f5acdc3"
        KV_BINDING_2 = "3cdca5f8bb22bc390deee10ebbb36be5"
      }
      durable_object_namespaces = {
        DO_BINDING_1 = "5eb63bbbe01eeed093cb22bb8f5acdc3"
        DO_BINDING_2 = "3cdca5f8bb22bc390deee10ebbb36be5"
      }
      r2_buckets = {
        R2_BINDING_1 = "some-bucket"
        R2_BINDING_2 = "other-bucket"
      }
      d1_databases = {
        D1_BINDING_1 = "445e2955-951a-4358-a35b-a4d0c813f63"
        D1_BINDING_2 = "a399414b-c697-409a-a688-377db6433cd9"
      }
      compatibility_date  = "2022-08-16"
      compatibility_flags = ["nodejs_compat", "streams_enable_constructors"]
    }
  }
}
