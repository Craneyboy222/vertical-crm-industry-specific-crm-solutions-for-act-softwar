#!/bin/bash

# Database migration script

# Exit on any error
set -e

# Navigate to backend directory
cd /path/to/enterprise-crm/backend

# Run migration using ORM (e.g., Sequelize)
node_modules/.bin/sequelize db:migrate

# Migration complete
echo "Database migration complete."
