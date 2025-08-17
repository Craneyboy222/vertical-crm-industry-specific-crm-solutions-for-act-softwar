#!/bin/bash

# Setup script for initial environment configuration

# Exit on any error
set -e

# Update package list and install system dependencies
sudo apt-get update
sudo apt-get install -y curl git docker.io docker-compose

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL client
sudo apt-get install -y postgresql-client

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Install Prometheus and Grafana
sudo docker pull prom/prometheus
sudo docker pull grafana/grafana

# Clone the repository
if [ ! -d "enterprise-crm" ]; then
  git clone https://github.com/your-org/enterprise-crm.git
fi

# Navigate to application directory
cd enterprise-crm

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Setup complete
echo "Setup complete."
