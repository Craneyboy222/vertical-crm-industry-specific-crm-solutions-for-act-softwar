#!/bin/bash

# Database seeding script

# Exit on any error
set -e

# Navigate to backend directory
cd /path/to/enterprise-crm/backend

# Run seeding using ORM (e.g., Sequelize)
node_modules/.bin/sequelize db:seed:all

# Seeding complete
echo "Database seeding complete."
