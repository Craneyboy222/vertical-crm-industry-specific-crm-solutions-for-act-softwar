#!/bin/bash

# Deployment script for application

# Exit on any error
set -e

# Navigate to application directory
cd /path/to/enterprise-crm

# Pull latest changes from repository
git pull origin main

# Build Docker containers
sudo docker-compose build

# Run database migrations
sudo docker-compose run backend npm run migrate

# Start all services
sudo docker-compose up -d

# Deployment complete
echo "Deployment complete."
