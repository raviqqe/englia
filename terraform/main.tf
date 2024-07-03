terraform {
  cloud {
    organization = "raviqqe"

    workspaces {
      name = "dictionary"
    }
  }

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }

    github = {
      source  = "integrations/github"
      version = "~> 6.0"
    }

    vercel = {
      source  = "vercel/vercel"
      version = "~> 1.0"
    }
  }
}

provider "github" {}

provider "cloudflare" {}

provider "vercel" {
  team = "raviqqe-playground"
}
