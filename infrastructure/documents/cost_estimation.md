AWS PostgreSQL Infrastructure – Cost Estimation
    Components Overview
    Component	Description	Cost Driver
    RDS PostgreSQL	Managed PostgreSQL DB, Multi-AZ enabled	Instance class, storage, backups
    VPC & Subnets	Custom networking with public/private subnets	No cost
    NAT Gateway	Enables outbound internet for private subnets	~$32/month + data transfer
    CloudWatch	Monitoring for RDS instance	Basic free, custom metrics $
    WAF	Web Application Firewall	~$5/month per ACL

    Estimated Monthly Costs
    Resource	Assumption	Approx. Monthly Cost
    RDS PostgreSQL	db.t3.medium, 20GB gp2, Multi-AZ	~$80–$100
    Backups	7-day retention, incremental	~$5–$10
    NAT Gateway	1 NAT gateway, low data traffic	~$35–$40
    CloudWatch Alarms	3 alarms, default metrics	Free–$2
    WAF	1 ACL with default rules	~$5–$10

    Total Estimated Cost: ~$125–$160/month

