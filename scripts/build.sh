#!/bin/bash

# Build script for compiling application

# Exit on any error
set -e

# Navigate to application directory
cd /path/to/enterprise-crm

# Build frontend
cd frontend
npm run build

# Build backend
cd ../backend
npm run build

# Build complete
echo "Build complete."
