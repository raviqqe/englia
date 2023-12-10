module "production_stack" {
  source                = "./modules/stack"
  name                  = "prodution"
  cloudflare_account_id = local.cloudflare_account.id
  vercel_project_id     = vercel_project.main.id
  vercel_target         = ["production"]
}

module "staging_stack" {
  source                = "./modules/stack"
  name                  = "staging"
  cloudflare_account_id = local.cloudflare_account.id
  vercel_project_id     = vercel_project.main.id
  vercel_target         = ["preview", "development"]
}
