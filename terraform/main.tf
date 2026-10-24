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

    random = {
      source = "hashicorp/random"
    }
  }
}

provider "github" {
  owner = "raviqqe"
}

provider "cloudflare" {}

provider "random" {}
