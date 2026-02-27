provider "google" {
  credentials = file("<YOUR_CREDENTIALS_FILE>.json")
  project     = var.project_id
  region      = var.region
}

resource "google_storage_bucket" "bucket" {
  name     = "${var.project_id}-bucket"
  location = var.region
}

module "gke" {
  source     = "./modules/gke"
  project_id = var.project_id
  region     = var.region
}

module "cloud_run" {
  source     = "./modules/cloud-run"
  project_id = var.project_id
  region     = var.region
}

output "bucket_name" {
  value = google_storage_bucket.bucket.name
}

output "gke_cluster_name" {
  value = module.gke.cluster_name
}

output "cloud_run_service_url" {
  value = module.cloud_run.service_url
}