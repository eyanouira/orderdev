#!/bin/bash
set -e

echo "🚀 Starting OrderOps deployment..."

# Check if docker and docker-compose are installed
if ! command -v docker &> /dev/null; then
    echo "Docker could not be found. Please install it first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "docker-compose could not be found. Please install it first."
    exit 1
fi

echo "📦 Pulling latest changes (if any)..."
# git pull origin main

echo "🏗️ Building and starting containers..."
docker-compose down
docker-compose up -d --build

echo "⏳ Waiting for database to be ready..."
sleep 10

echo "✅ Deployment completed successfully!"
echo "🌐 Frontend is available at http://localhost:3000"
echo "🔌 API is available at http://localhost:8000"
echo "📚 API Docs available at http://localhost:8000/api/docs"

# Run healthcheck
./scripts/healthcheck.sh
