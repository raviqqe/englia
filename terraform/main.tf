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
