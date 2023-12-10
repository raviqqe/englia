module "production_stack" {
  source            = "./modules/stack"
  name              = "prodution"
  vercel_project_id = vercel_project.main.id
  vercel_target     = ["production"]
}

module "staging_stack" {
  source            = "./modules/stack"
  name              = "prodution"
  vercel_project_id = vercel_project.main.id
  vercel_target     = ["preview", "development"]
}
