data "cloudflare_accounts" "main" {}

locals {
  cloudflare_account = data.cloudflare_accounts.main.accounts[0]
}
