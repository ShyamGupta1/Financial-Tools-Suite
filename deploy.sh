#!/bin/bash

# Deployment script for Financial Tools App

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
NAMESPACE="financial-tools"
APP_NAME="financial-tools-app"
IMAGE_NAME="financial-tools"
REGISTRY="your-registry.com"

echo -e "${GREEN}Starting deployment of Financial Tools App...${NC}"

# Build Docker image
echo -e "${YELLOW}Building Docker image...${NC}"
docker build -t ${IMAGE_NAME}:latest .

# Tag image for registry
docker tag ${IMAGE_NAME}:latest ${REGISTRY}/${IMAGE_NAME}:latest
docker tag ${IMAGE_NAME}:latest ${REGISTRY}/${IMAGE_NAME}:$(date +%Y%m%d-%H%M%S)

# Push to registry
echo -e "${YELLOW}Pushing image to registry...${NC}"
docker push ${REGISTRY}/${IMAGE_NAME}:latest
docker push ${REGISTRY}/${IMAGE_NAME}:$(date +%Y%m%d-%H%M%S)

# Apply Kubernetes manifests
echo -e "${YELLOW}Applying Kubernetes manifests...${NC}"
kubectl apply -f k8s/

# Wait for deployment
echo -e "${YELLOW}Waiting for deployment to complete...${NC}"
kubectl rollout status deployment/${APP_NAME} -n ${NAMESPACE}

# Check pod status
echo -e "${YELLOW}Checking pod status...${NC}"
kubectl get pods -n ${NAMESPACE}

# Get service information
echo -e "${YELLOW}Service information:${NC}"
kubectl get svc -n ${NAMESPACE}

echo -e "${GREEN}Deployment completed successfully!${NC}"
