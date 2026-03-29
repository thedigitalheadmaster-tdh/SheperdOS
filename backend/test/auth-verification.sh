#!/bin/bash

# Configuration
API_URL="http://localhost:3000/api/v1"
CHURCH_NAME="Test Church $(date +%s)"
USER_NAME="Admin User"
EMAIL="admin$(date +%s)@example.com"
PASSWORD="securepassword123"

echo "---------------------------------------------------"
echo "Testing Authentication Endpoints against $API_URL"
echo "---------------------------------------------------"

# 1. Register
echo "1. Registering new church and user..."
REGISTER_RESPONSE=$(curl -s -X POST "$API_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{
    \"churchName\": \"$CHURCH_NAME\",
    \"name\": \"$USER_NAME\",
    \"email\": \"$EMAIL\",
    \"password\": \"$PASSWORD\"
  }")

echo "Response: $REGISTER_RESPONSE"

# Extract Church ID (using simple grep/sed for portability if jq is missing, but assume jq might be useful, or just string manip)
# Let's hope for valid JSON response.
# If implicit jq is not available, we can just print response and check manually, but let's try to extract for Login step.
# Or just rely on user seeing output. BUT I need to automate login in this script.
# I'll use grep/sed to extract churchId if possible.
# Response format: {"message":"...","church":{"id":"...","name":"..."},"user":{...}}

CHURCH_ID=$(echo $REGISTER_RESPONSE | grep -o '"id":"[^"]*' | head -1 | cut -d'"' -f4)

if [ -z "$CHURCH_ID" ]; then
  echo "Failed to extract Church ID. Exiting."
  exit 1
fi

echo "Extracted Church ID: $CHURCH_ID"

# 2. Login
echo -e "\n2. Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{
    \"churchId\": \"$CHURCH_ID\",
    \"email\": \"$EMAIL\",
    \"password\": \"$PASSWORD\"
  }")

echo "Response: $LOGIN_RESPONSE"

# Extract Token
TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"access_token":"[^"]*' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "Failed to extract Token. Exiting."
  exit 1
fi

echo "Extracted Token: ${TOKEN:0:20}..."

# 3. Access Protected Route
echo -e "\n3. Accessing /auth/profile (Protected)..."
PROFILE_RESPONSE=$(curl -s -X GET "$API_URL/auth/profile" \
  -H "Authorization: Bearer $TOKEN")

echo "Response: $PROFILE_RESPONSE"

# Check if profile contains email
if [[ "$PROFILE_RESPONSE" == *"$EMAIL"* ]]; then
  echo -e "\nSUCCESS: Protected route accessed and confirmed user email."
else
  echo -e "\nFAILURE: Could not verify user profile."
fi
