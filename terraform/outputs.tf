output "aws_region" {
  value = var.aws_region
}

output "ecr_repository_url" {
  value = aws_ecr_repository.repo.repository_url
}

output "ecs_cluster_name" {
  value = aws_ecs_cluster.cluster.name
}

output "ecs_service_name" {
  value = aws_ecs_service.service.name
}

output "task_definition_family" {
  value = aws_ecs_task_definition.placeholder.family
}

output "container_name" {
  value = "app"
}

output "alb_dns_name" {
  value = aws_lb.alb.dns_name
}

output "db_host" {
  value = aws_db_instance.postgres.address
}

output "db_port" {
  value = aws_db_instance.postgres.port
}

output "db_name" {
  value = var.db_name
}

output "db_secret_arn" {
  value = aws_secretsmanager_secret.db.arn
}

output "github_actions_role_arn" {
  value = aws_iam_role.github_actions.arn
}