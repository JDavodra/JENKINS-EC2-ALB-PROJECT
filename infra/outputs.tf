output "vpc_id" {
  value = aws_vpc.main.id
}
output "public_subnet_ids" {
  value = [
    aws_subnet.public_a.id,
    aws_subnet.public_b.id
  ]
}
output "alb_sg_id" {
  value = aws_security_group.alb_sg.id
}

output "ec2_sg_id" {
  value = aws_security_group.ec2_sg.id
}

output "rds_sg_id" {
  value = aws_security_group.rds_sg.id
}
output "staging_public_ip" {
  value = aws_instance.staging.public_ip
}

output "prod_public_ip" {
  value = aws_instance.prod.public_ip
}
output "alb_dns_name" {
  value = aws_lb.app.dns_name
}
output "jenkins_public_ip" {
  value = aws_instance.jenkins.public_ip
}
