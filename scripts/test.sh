#!/bin/bash

# Test script for running application tests

# Exit on any error
set -e

# Navigate to backend and run tests
cd /path/to/enterprise-crm/backend
npm test

# Navigate to frontend and run tests
cd ../frontend
npm test

# Tests complete
echo "All tests passed."
