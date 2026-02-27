output "gke_cluster_name" {
  value = google_container_cluster.primary.name
}

output "gke_cluster_endpoint" {
  value = google_container_cluster.primary.endpoint
}

output "gke_cluster_location" {
  value = google_container_cluster.primary.location
}

output "cloud_run_service_url" {
  value = google_cloud_run_service.default.status[0].url
}