# Example Requests - Members Module

These examples assume you have a valid JWT token with the required church context.

### 1. Create a Member
```http
POST /members
Content-Type: application/json
Authorization: Bearer <your_token>

{
  "first_name": "Jane",
  "last_name": "Smith",
  "email": "jane.smith@example.com",
  "phone": "+1987654321",
  "gender": "Female",
  "membership_status": "Active",
  "date_of_birth": "1990-05-15"
}
```

### 2. List Members
```http
GET /members?page=1&limit=10
Authorization: Bearer <your_token>
```

### 3. Search Members
```http
GET /members?search=Jane
Authorization: Bearer <your_token>
```

### 4. Get Single Member
```http
GET /members/<member_id>
Authorization: Bearer <your_token>
```

### 5. Update Member
```http
PUT /members/<member_id>
Content-Type: application/json
Authorization: Bearer <your_token>

{
  "membership_status": "Inactive"
}
```

### 6. Delete Member (Soft Delete)
```http
DELETE /members/<member_id>
Authorization: Bearer <your_token>
```

---

**Note**: All queries are automatically scoped to the `church_id` found in your JWT. Deleting a member will mark `is_deleted` as true and record an entry in the `audit_logs` table.
