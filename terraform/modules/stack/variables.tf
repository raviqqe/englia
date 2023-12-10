variable "name" {
  type = string
}

variable "cloudflare_account_id" {
  type = string
}

variable "vercel_project_id" {
  type = string
}

variable "vercel_target" {
  type = list(string)
}
