terraform {
  cloud {
    organization = "raviqqe"

    workspaces {
      name = "dictionary"
    }
  }

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }

    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 4.0"
    }

    github = {
      source  = "integrations/github"
      version = "~> 5.0"
    }

    vercel = {
      source  = "vercel/vercel"
      version = "~> 1.0"
    }
  }
}

provider "aws" {
  region = "us-west-2"
}

provider "github" {}

provider "cloudflare" {}

provider "vercel" {
  team = "code2d"
}
