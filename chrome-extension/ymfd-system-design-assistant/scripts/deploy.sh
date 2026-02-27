#!/bin/bash

# Set variables
PROJECT_ID="your-gcp-project-id"
REGION="us-central1"
CLUSTER_NAME="your-cluster-name"
SERVICE_NAME="your-service-name"
IMAGE_NAME="gcr.io/$PROJECT_ID/$SERVICE_NAME"

# Authenticate with GCP
gcloud auth login

# Set the project
gcloud config set project $PROJECT_ID

# Build the Docker image
docker build -t $IMAGE_NAME .

# Push the Docker image to Google Container Registry
docker push $IMAGE_NAME

# Deploy to Google Kubernetes Engine
gcloud container clusters get-credentials $CLUSTER_NAME --region $REGION
kubectl apply -f infra/terraform/modules/gke/deployment.yaml

# Deploy to Google Cloud Run
gcloud run deploy $SERVICE_NAME --image $IMAGE_NAME --region $REGION --platform managed --allow-unauthenticated

echo "Deployment completed successfully!"