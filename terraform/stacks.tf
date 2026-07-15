module "production_stack" {
  source                = "./modules/stack"
  name                  = "production"
  cloudflare_account_id = local.cloudflare_account.id
}

module "staging_stack" {
  source                = "./modules/stack"
  name                  = "staging"
  cloudflare_account_id = local.cloudflare_account.id
}
