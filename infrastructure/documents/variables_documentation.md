# Variables Documentation for AWS PostgreSQL Infrastructure

This document provides an overview of the variables used in your Terraform configuration, describing their purpose, data type, and default values (if applicable).

---

## 1. aws_region

- Description: The AWS region where the infrastructure will be deployed.
- Type: `string`
- Default: `"us-east-1"`
- Usage: Set the desired AWS region to deploy the resources, for example, `"us-west-2"` or `"eu-west-1"`.
  
Example:
```hcl
aws_region = "us-east-1"
```

---

## 2. environment

- Description: The environment in which the infrastructure is being deployed (e.g., dev, prod).
- Type: `string`
- Default: `"dev"`
- Usage: This is used for naming resources to distinguish them between different environments (e.g., dev, staging, prod).

Example:
```hcl
environment = "dev"
```

---

## 3. db_username

- Description: The username for the PostgreSQL database.
- Type: `string`
- Sensitive: Yes
- Usage: Set a secure username for accessing the database. This username will be used during the RDS instance creation.

Example:
```hcl
db_username = "admin"
```

---

## 4. db_password

- Description: The password for the PostgreSQL database.
- Type: `string`
- Sensitive: Yes
- Usage: This password is used to authenticate the database user. It is stored securely using the `sensitive = true` attribute.

Example:
```hcl
db_password = "SuperSecret123!"
```

---

## 5. rds_instance_class

- Description: The instance type for the RDS PostgreSQL database.
- Type: `string`
- Default: `"db.t3.micro"`
- Usage: Choose the instance type based on the workload size and performance requirements. Common options for PostgreSQL are `db.t3.micro`, `db.t3.small`, and `db.m5.large`.

Example:
```hcl
rds_instance_class = "db.t3.micro"
```

---

## 6. rds_allocated_storage

- Description: The allocated storage (in GB) for the PostgreSQL RDS instance.
- Type: `number`
- Default: `20`
- Usage: Specify the amount of storage you need. Adjust based on expected database size and growth.

Example:
```hcl
rds_allocated_storage = 50
```

---

## 7. rds_multi_az

- Description: Whether the RDS PostgreSQL instance should be deployed in a Multi-AZ configuration for high availability.
- Type: `bool`
- Default: `true`
- Usage: Set to `true` to enable Multi-AZ deployment, which ensures automatic failover and higher availability for your database.

Example:
```hcl
rds_multi_az = true
```

---

## 8. db_instance_identifier

- Description: The identifier for the RDS PostgreSQL instance.
- Type: `string`
- Usage: Set a unique name for the RDS instance to identify it in AWS.

Example:
```hcl
db_instance_identifier = "my-postgresql-db"
```

---

## 9. db_name

- Description: The name of the initial database to be created when the PostgreSQL instance is created.
- Type: `string`
- Usage: Set the name of the primary database that you want to create during the setup.

Example:
```hcl
db_name = "mydatabase"
```

---

## 10. rds_security_group_id

- Description: The security group ID associated with the RDS PostgreSQL instance.
- Type: `string`
- Usage: The security group controls inbound and outbound traffic to the RDS instance. Typically, this is set to the security group ID created in your networking module.

Example:
```hcl
rds_security_group_id = module.networking.rds_sg_id
```

---

## 11. db_backup_retention_period

- Description: The number of days for which RDS backups are retained.
- Type: `number`
- Default: `7`
- Usage: Set how long RDS should keep automatic backups. It can range from 1 to 365 days.

Example:
```hcl
db_backup_retention_period = 7
```

---

## 12. monitoring_enabled

- Description: A flag to enable or disable CloudWatch monitoring for RDS.
- Type: `bool`
- Default: `true`
- Usage: Set this to `true` to enable CloudWatch monitoring for your RDS instance, including CPU utilization, storage, and connection counts.

Example:
```hcl
monitoring_enabled = true
```

---

## 13. waf_enabled

- Description: A flag to enable or disable AWS WAF.
- Type: `bool`
- Default: `true`
- Usage: Set this to `true` to enable AWS WAF for securing your application.

Example:
```hcl
waf_enabled = true
```

---

## Final Notes on Variables:

- Sensitive Variables: Passwords or secret keys (e.g., `db_password`) should always be handled securely and never hardcoded in the code. Consider using AWS Secrets Manager or environment variables for sensitive values.
- Customization: Depending on your environment and use case, you might want to adjust instance types, storage configurations, or monitoring settings.

---

If you'd like, I can add this documentation directly to your project or make any modifications. Let me know!