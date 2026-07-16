module "production_stack" {
  source = "./modules/stack"
  # cspell: disable-next-line
  name                  = "prodution"
  cloudflare_account_id = local.cloudflare_account.id
}

# TODO Use the staging stack for branch previews.
module "staging_stack" {
  source                = "./modules/stack"
  name                  = "staging"
  cloudflare_account_id = local.cloudflare_account.id
}
