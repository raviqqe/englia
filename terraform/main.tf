terraform {
  cloud {
    hostname     = "tf.pulumi.com"
    organization = "raviqqe-org"

    workspaces {
      name = "englia_main"
    }
  }

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "5.30.0"
    }

    github = {
      source  = "integrations/github"
      version = "6.13.0"
    }

    random = {
      source  = "hashicorp/random"
      version = "3.9.1"
    }
  }
}

provider "github" {
  owner = "raviqqe"
}

provider "cloudflare" {}

provider "random" {}
