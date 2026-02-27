variable "project_id" {
  description = "The GCP project ID"
  type        = string
}

variable "region" {
  description = "The GCP region to deploy resources"
  type        = string
  default     = "us-central1"
}

variable "zone" {
  description = "The GCP zone to deploy resources"
  type        = string
  default     = "us-central1-a"
}

variable "cluster_name" {
  description = "The name of the GKE cluster"
  type        = string
  default     = "ymfd-cluster"
}

variable "db_instance_name" {
  description = "The name of the Neon database instance"
  type        = string
  default     = "ymfd-db-instance"
}

variable "db_user" {
  description = "The username for the Neon database"
  type        = string
}

variable "db_password" {
  description = "The password for the Neon database"
  type        = string
}

variable "gemini_api_key" {
  description = "API key for Gemini analysis"
  type        = string
}