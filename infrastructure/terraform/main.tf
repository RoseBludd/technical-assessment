module "networking" {
  source      = "./modules/networking"
  environment = var.environment
}

module "rds" {
  source             = "./modules/rds"
  environment        = var.environment
  db_username        = var.db_username
  db_password        = var.db_password
  private_subnet_ids = module.networking.private_subnet_ids
  rds_sg_id          = module.networking.rds_sg_id
}

module "monitoring" {
  source           = "./modules/monitoring"
  environment      = var.environment
  rds_instance_id  = module.rds.db_instance_id
}

module "waf" {
  source      = "./modules/waf"
  environment = var.environment
}