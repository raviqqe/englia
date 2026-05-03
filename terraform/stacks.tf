module "production_stack" {
  source                = "./modules/stack"
  name                  = "prodution"
  cloudflare_account_id = local.cloudflare_account.id
}
