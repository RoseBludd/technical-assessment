#!/bin/bash

echo "=== Backend API Test Script ==="
echo ""

# Base URL
BASE_URL="http://localhost:5000"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Test counter
TESTS_PASSED=0
TESTS_FAILED=0

# Helper function to test endpoint
test_endpoint() {
    local name=$1
    local method=$2
    local endpoint=$3
    local data=$4
    local token=$5
    
    echo -n "Testing: $name... "
    
    if [ -z "$token" ]; then
        response=$(curl -s -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data" \
            -w "\n%{http_code}")
    else
        response=$(curl -s -X $method "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -H "Authorization: Bearer $token" \
            -d "$data" \
            -w "\n%{http_code}")
    fi
    
    status_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)
    
    if [ "$status_code" -ge 200 ] && [ "$status_code" -lt 300 ]; then
        echo -e "${GREEN}✓ PASSED${NC} (Status: $status_code)"
        TESTS_PASSED=$((TESTS_PASSED + 1))
        echo "$body"
    else
        echo -e "${RED}✗ FAILED${NC} (Status: $status_code)"
        TESTS_FAILED=$((TESTS_FAILED + 1))
        echo "$body"
    fi
    echo ""
}

# Clean up test user
echo "Cleaning up existing test data..."
echo ""

# Generate unique email
TIMESTAMP=$(date +%s)
EMAIL="testuser${TIMESTAMP}@example.com"

# 1. Register User
echo "=== User Management Tests ==="
test_endpoint "Register User" "POST" "/api/users/register" \
    "{\"name\":\"Test User\",\"email\":\"$EMAIL\",\"password\":\"password123\"}"

# 2. Login
echo "=== Authentication Tests ==="
login_response=$(curl -s -X POST "$BASE_URL/api/users/login" \
    -H "Content-Type: application/json" \
    -d "{\"email\":\"$EMAIL\",\"password\":\"password123\"}")

TOKEN=$(echo $login_response | grep -o '"token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
    echo -e "${RED}Failed to get authentication token${NC}"
    exit 1
fi

echo "Authentication token obtained ✓"
echo ""

# 3. Get Profile
test_endpoint "Get User Profile" "GET" "/api/users/profile" "" "$TOKEN"

# 4. Get All Users
test_endpoint "Get All Users" "GET" "/api/users" "" "$TOKEN"

# 5. Create Task
echo "=== Task Management Tests ==="
create_task_response=$(curl -s -X POST "$BASE_URL/api/tasks" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -d '{"title":"Test Task","description":"This is a test task"}')

TASK_ID=$(echo $create_task_response | grep -o '"id":[0-9]*' | cut -d':' -f2)

echo "Task created with ID: $TASK_ID ✓"
echo ""

# 6. Get All Tasks
test_endpoint "Get All Tasks" "GET" "/api/tasks" "" "$TOKEN"

# 7. Get Task by ID
test_endpoint "Get Task by ID" "GET" "/api/tasks/$TASK_ID" "" "$TOKEN"

# 8. Update Task
test_endpoint "Update Task" "PUT" "/api/tasks/$TASK_ID" \
    "{\"title\":\"Updated Task\",\"status\":\"IN_PROGRESS\"}" "$TOKEN"

# 9. Get Task (verify update)
test_endpoint "Verify Task Update" "GET" "/api/tasks/$TASK_ID" "" "$TOKEN"

# Summary
echo "=== Test Summary ==="
echo -e "Tests Passed: ${GREEN}$TESTS_PASSED${NC}"
echo -e "Tests Failed: ${RED}$TESTS_FAILED${NC}"
echo ""

if [ $TESTS_FAILED -eq 0 ]; then
    echo -e "${GREEN}All tests passed! ✓${NC}"
    exit 0
else
    echo -e "${RED}Some tests failed${NC}"
    exit 1
fi
