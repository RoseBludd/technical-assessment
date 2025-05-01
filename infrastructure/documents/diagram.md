digraph G {
  rankdir = "RL";
  node [shape = rect, fontname = "sans-serif"];
  subgraph "cluster_module.monitoring" {
    label = "module.monitoring"
    fontname = "sans-serif"
    "module.monitoring.aws_cloudwatch_metric_alarm.cpu_utilization" [label="aws_cloudwatch_metric_alarm.cpu_utilization"];
    "module.monitoring.aws_cloudwatch_metric_alarm.db_connections" [label="aws_cloudwatch_metric_alarm.db_connections"];
    "module.monitoring.aws_cloudwatch_metric_alarm.free_storage_space" [label="aws_cloudwatch_metric_alarm.free_storage_space"];
  }
  subgraph "cluster_module.networking" {
    label = "module.networking"
    fontname = "sans-serif"
    "module.networking.data.aws_availability_zones.available" [label="data.aws_availability_zones.available"];
    "module.networking.aws_eip.nat" [label="aws_eip.nat"];
    "module.networking.aws_internet_gateway.igw" [label="aws_internet_gateway.igw"];
    "module.networking.aws_nat_gateway.nat" [label="aws_nat_gateway.nat"];
    "module.networking.aws_route.private_nat_access" [label="aws_route.private_nat_access"];
    "module.networking.aws_route.public_internet_access" [label="aws_route.public_internet_access"];
    "module.networking.aws_route_table.private" [label="aws_route_table.private"];
    "module.networking.aws_route_table.public" [label="aws_route_table.public"];
    "module.networking.aws_route_table_association.private" [label="aws_route_table_association.private"];   
    "module.networking.aws_route_table_association.public" [label="aws_route_table_association.public"];     
    "module.networking.aws_security_group.rds_sg" [label="aws_security_group.rds_sg"];
    "module.networking.aws_subnet.private" [label="aws_subnet.private"];
    "module.networking.aws_subnet.public" [label="aws_subnet.public"];
    "module.networking.aws_vpc.main" [label="aws_vpc.main"];
  }
  subgraph "cluster_module.rds" {
    label = "module.rds"
    fontname = "sans-serif"
    "module.rds.aws_db_instance.postgres" [label="aws_db_instance.postgres"];
    "module.rds.aws_db_subnet_group.rds" [label="aws_db_subnet_group.rds"];
  }
  subgraph "cluster_module.waf" {
    label = "module.waf"
    fontname = "sans-serif"
    "module.waf.aws_wafv2_web_acl.web_acl" [label="aws_wafv2_web_acl.web_acl"];
  }
  "module.monitoring.aws_cloudwatch_metric_alarm.cpu_utilization" -> "module.rds.aws_db_instance.postgres";  
  "module.monitoring.aws_cloudwatch_metric_alarm.db_connections" -> "module.rds.aws_db_instance.postgres";   
  "module.monitoring.aws_cloudwatch_metric_alarm.free_storage_space" -> "module.rds.aws_db_instance.postgres";
  "module.networking.aws_internet_gateway.igw" -> "module.networking.aws_vpc.main";
  "module.networking.aws_nat_gateway.nat" -> "module.networking.aws_eip.nat";
  "module.networking.aws_nat_gateway.nat" -> "module.networking.aws_subnet.public";
  "module.networking.aws_route.private_nat_access" -> "module.networking.aws_nat_gateway.nat";
  "module.networking.aws_route.private_nat_access" -> "module.networking.aws_route_table.private";
  "module.networking.aws_route.public_internet_access" -> "module.networking.aws_internet_gateway.igw";      
  "module.networking.aws_route.public_internet_access" -> "module.networking.aws_route_table.public";        
  "module.networking.aws_route_table.private" -> "module.networking.aws_vpc.main";
  "module.networking.aws_route_table.public" -> "module.networking.aws_vpc.main";
  "module.networking.aws_route_table_association.private" -> "module.networking.aws_route_table.private";    
  "module.networking.aws_route_table_association.private" -> "module.networking.aws_subnet.private";
  "module.networking.aws_route_table_association.public" -> "module.networking.aws_route_table.public";      
  "module.networking.aws_route_table_association.public" -> "module.networking.aws_subnet.public";
  "module.networking.aws_security_group.rds_sg" -> "module.networking.aws_vpc.main";
  "module.networking.aws_subnet.private" -> "module.networking.data.aws_availability_zones.available";       
  "module.networking.aws_subnet.private" -> "module.networking.aws_vpc.main";
  "module.networking.aws_subnet.public" -> "module.networking.data.aws_availability_zones.available";        
  "module.networking.aws_subnet.public" -> "module.networking.aws_vpc.main";
  "module.rds.aws_db_instance.postgres" -> "module.networking.aws_security_group.rds_sg";
  "module.rds.aws_db_instance.postgres" -> "module.rds.aws_db_subnet_group.rds";
  "module.rds.aws_db_subnet_group.rds" -> "module.networking.aws_subnet.private";
}
