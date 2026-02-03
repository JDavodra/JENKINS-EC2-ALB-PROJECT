variable "aws_region" {
  description = "AWS region to deploy into"
  type        = string
  default     = "us-east-1"
}

variable "my_ip_cidr" {
  description = "Your public IPv4 in CIDR format (example: 1.2.3.4/32)"
  type        = string
}

variable "app_port" {
  description = "Backend port that ALB will forward to on EC2"
  type        = number
  default     = 3000
}

variable "key_name" {
  description = "EC2 key pair name for SSH access"
  type        = string
}

