variable "app_name" {
  type    = string
  default = "demo-app"
}

variable "app_port" {
  type    = string
  default = "3000"
}
variable "aws_region" {
  type    = string
  default = "us-east-1"
}

variable "github_owner" {
  type = string
}

variable "github_repo" {
  type = string
}

variable "db_name" {
  type    = string
  default = "appdb"
}

variable "db_username" {
  type    = string
  default = "appuser"
}