terraform {
  cloud {
    organization = "raviqqe"

    workspaces {
      name = "englia"
    }
  }

  required_providers {
    cloudflare = {
      source = "cloudflare/cloudflare"
    }

    github = {
      source = "integrations/github"
    }
  }
}

provider "github" {}

provider "cloudflare" {}
