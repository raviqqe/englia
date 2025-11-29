terraform {
  cloud {
    organization = "raviqqe"

    workspaces {
      name = "dictionary"
    }
  }

  required_providers {
    cloudflare4 = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0.0"
    }

    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0.0"
    }

    github = {
      source = "integrations/github"
    }

    vercel = {
      source = "vercel/vercel"
    }
  }
}

provider "github" {}

provider "cloudflare" {}

provider "vercel" {
  team = "raviqqe-playground"
}
