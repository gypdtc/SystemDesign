resource "google_cloud_run_service" "system_design_service" {
  name     = "system-design-service"
  location = var.region

  template {
    spec {
      containers {
        image = var.container_image

        env {
          name  = "DATABASE_URL"
          value = var.database_url
        }

        env {
          name  = "GEMINI_API_KEY"
          value = var.gemini_api_key
        }
      }
    }
  }

  traffic {
    percent         = 100
    latest_revision = true
  }
}

resource "google_cloud_run_service_iam_member" "invoker" {
  service = google_cloud_run_service.system_design_service.name
  location = google_cloud_run_service.system_design_service.location
  role    = "roles/run.invoker"
  member  = "allUsers"
}

output "service_url" {
  value = google_cloud_run_service.system_design_service.status[0].url
}