terraform {
  cloud {
    organization = "raviqqe"

    workspaces {
      name = "dictionary"
    }
  }
}

provider "aws" {
  region = "us-west-2"
}

provider "github" {}

provider "cloudflare" {}
