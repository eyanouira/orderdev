#!/bin/bash

echo "🔍 Running Health Checks..."

# Check API
API_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/api/v1/health)
if [ "$API_STATUS" -eq 200 ]; then
    echo "✅ API is UP (HTTP 200)"
else
    echo "❌ API is DOWN (HTTP $API_STATUS)"
    exit 1
fi

# Check Frontend
FRONTEND_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)
if [ "$FRONTEND_STATUS" -eq 200 ]; then
    echo "✅ Frontend is UP (HTTP 200)"
else
    echo "❌ Frontend is DOWN (HTTP $FRONTEND_STATUS)"
    exit 1
fi

echo "🎉 All services are healthy!"
exit 0
