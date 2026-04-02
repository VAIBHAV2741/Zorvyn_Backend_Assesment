# 💰 Finance Data Processing & Access Control Backend

A scalable backend system for managing financial records with role-based access control and dashboard analytics.

This project simulates a finance dashboard backend where users interact with financial data based on their assigned roles. It focuses on clean architecture


## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- TypeScript

### Database
- PostgreSQL (NeonDB)

### ORM
- Prisma

### Validation
- Zod

### Other Tools
- CORS
- REST APIs


## 📁 Project Structure

The project follows a modular and scalable architecture with clear separation of concerns.

```src/
│
├── modules/
│   ├── user/
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   ├── user.repository.ts
│   │   ├── user.routes.ts
│   │   └── user.types.ts
│   │
│   ├── finance/
│   │   ├── finance.controller.ts
│   │   ├── finance.service.ts
│   │   ├── finance.repository.ts
│   │   ├── finance.routes.ts
│   │   └── finance.types.ts
│   │
│   └── dashboard/
│       ├── dashboard.controller.ts
│       ├── dashboard.service.ts
│       └── dashboard.routes.ts
│
├── middleware/
│   └── role.middleware.ts
│
├── utils/
│   └── validation.ts
│
├── prisma/
│   └── schema.prisma
│
├── app.ts
└── server.ts  ```


### 🧠 Architecture Pattern

The backend follows a layered architecture:

- **Routes** → Handle incoming HTTP requests
- **Controllers** → Process request & response
- **Services** → Contain business logic
- **Repositories** → Handle database operations

This separation improves maintainability, scalability, and testability.



## 🚀 Core Features

### 👤 User & Role Management
- Create, update, and manage users
- Assign roles: `VIEWER`, `ANALYST`, `ADMIN`
- Manage user status: `ACTIVE` / `INACTIVE`
- Role-based access control enforced via middleware

---

### 💰 Financial Records Management
- Create financial records (income / expense)
- Update and delete records
- Fetch records with filtering:
  - By type (INCOME / EXPENSE)
  - By category
  - By date range

---

### 📊 Dashboard & Analytics APIs
- Total Income calculation
- Total Expenses calculation
- Net Balance computation
- Category-wise expense breakdown
- Monthly trends for financial analysis
- Recent transaction activity

---

### 🔐 Role-Based Access Control (RBAC)
- **Viewer**
  - Can view dashboard data only

- **Analyst**
  - Can view financial records
  - Can access analytics and insights

- **Admin**
  - Full access to users and financial records
  - Can create, update, and delete data

Access control is enforced at the backend level using middleware.

---

### ✅ Validation & Error Handling
- Input validation using Zod schemas
- Prevents invalid data from entering the system
- Consistent error responses with appropriate HTTP status codes
- Handles database errors (e.g., duplicate email) gracefully

---

### 🗄️ Data Persistence
- PostgreSQL database hosted on NeonDB
- Prisma ORM used for schema modeling and database interaction
- Strong typing between database and application layer




# 📘 PHASE 5: API Endpoints

## 📡 Base URL
```
http://localhost:5000
```

---

## 👤 User APIs

### ➕ Create User
**POST** `/users`

**Headers:**
```
role: ADMIN
```

**Body:**
```json
{
  "name": "Tanay",
  "email": "tanay@test.com",
  "role": "ADMIN"
}
```

### 📥 Get All Users
**GET** `/users`

**Headers:**
```
role: ADMIN
```

### ✏️ Update User
**PUT** `/users/:id`

**Headers:**
```
role: ADMIN
```

---

## 💰 Financial Records APIs

### ➕ Create Record
**POST** `/records`

**Headers:**
```
role: ADMIN
```

**Body:**
```json
{
  "amount": 1000,
  "type": "INCOME",
  "category": "Salary",
  "date": "2024-04-01",
  "createdBy": "user-id"
}
```

### 📥 Get Records
**GET** `/records`

**Headers:**
```
role: ANALYST
```

**Query Params (optional):**
```
?type=INCOME&category=Salary
```

### ✏️ Update Record
**PUT** `/records/:id`

**Headers:**
```
role: ADMIN
```

### ❌ Delete Record
**DELETE** `/records/:id`

**Headers:**
```
role: ADMIN
```

---

## 📊 Dashboard APIs

### 📈 Summary
**GET** `/dashboard/summary`

**Headers:**
```
role: ANALYST
```

### 📊 Category Breakdown
**GET** `/dashboard/categories`

**Headers:**
```
role: ANALYST
```

### 📅 Monthly Trends
**GET** `/dashboard/trends`

**Headers:**
```
role: ANALYST
```

---


#  Setup Instructions

## ⚙️ Getting Started

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd finance-backend
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=your_neon_database_url
PORT=5000
```

---

### 4️⃣ Setup Database (Prisma)

Generate Prisma client:
```bash
npx prisma generate
```

Push schema to database:
```bash
npx prisma db push
```

**(Optional)** Open Prisma Studio to view your database:
```bash
npx prisma studio
```

---

### 5️⃣ Run the Server

Start the development server:
```bash
npm run dev
```

✅ Server will be running at:
```
http://localhost:5000
```

---

## 🧪 Testing APIs

You can test the APIs using any of these tools:

| Tool | Usage |
|------|-------|
| **Postman** | GUI-based API testing with request/response history |
| **curl** | Command-line HTTP requests (lightweight & quick) |
| **PowerShell** | `Invoke-RestMethod` cmdlet for Windows users |

### Example: Testing with curl

```bash
# Get all users
curl -X GET http://localhost:5000/users \
  -H "role: ADMIN"

# Create a new user
curl -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -H "role: ADMIN" \
  -d '{
    "name": "Tanay",
    "email": "tanay@test.com",
    "role": "ADMIN"
  }'
```

### Example: Testing with PowerShell

```powershell
# Get all users
$headers = @{ "role" = "ADMIN" }
Invoke-RestMethod -Uri "http://localhost:5000/users" `
  -Method GET `
  -Headers $headers

# Create a new user
$body = @{
  name = "Tanay"
  email = "tanay@test.com"
  role = "ADMIN"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/users" `
  -Method POST `
  -Headers $headers `
  -Body $body `
  -ContentType "application/json"
```

---

## ✨ You're All Set!

Your finance backend is ready to use. Start building! 🚀

# 📘 PHASE 6: Setup Instructions

## ⚙️ Getting Started

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd finance-backend
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=your_neon_database_url
PORT=5000
```

---

### 4️⃣ Setup Database (Prisma)

Generate Prisma client:
```bash
npx prisma generate
```

Push schema to database:
```bash
npx prisma db push
```

**(Optional)** Open Prisma Studio to view your database:
```bash
npx prisma studio
```

---

### 5️⃣ Run the Server

Start the development server:
```bash
npm run dev
```

✅ Server will be running at:
```
http://localhost:5000
```

---

## 🧪 Testing APIs

You can test the APIs using any of these tools:

| Tool | Usage |
|------|-------|
| **Postman** | GUI-based API testing with request/response history |
| **curl** | Command-line HTTP requests (lightweight & quick) |
| **PowerShell** | `Invoke-RestMethod` cmdlet for Windows users |

### Example: Testing with curl

```bash
# Get all users
curl -X GET http://localhost:5000/users \
  -H "role: ADMIN"

# Create a new user
curl -X POST http://localhost:5000/users \
  -H "Content-Type: application/json" \
  -H "role: ADMIN" \
  -d '{
    "name": "Tanay",
    "email": "tanay@test.com",
    "role": "ADMIN"
  }'
```

### Example: Testing with PowerShell

```powershell
# Get all users
$headers = @{ "role" = "ADMIN" }
Invoke-RestMethod -Uri "http://localhost:5000/users" `
  -Method GET `
  -Headers $headers

# Create a new user
$body = @{
  name = "Tanay"
  email = "tanay@test.com"
  role = "ADMIN"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/users" `
  -Method POST `
  -Headers $headers `
  -Body $body `
  -ContentType "application/json"
```

---

## ✨ You're All Set!

Your finance backend is ready to use. Start building! 🚀

## 🧠 Assumptions & Design Decisions

### 📌 Assumptions
- Roles are predefined as `VIEWER`, `ANALYST`, and `ADMIN`
- Authentication is simplified using a `role` header (no JWT/session implemented)
- Financial record `type` is restricted to `INCOME` or `EXPENSE`
- `createdBy` is stored as a user identifier (no foreign key relation enforced)
- Dates are provided in ISO string format

---

### 🏗️ Design Decisions

#### 1. Layered Architecture
The project follows a modular layered structure:
- Controllers handle request/response
- Services contain business logic
- Repositories interact with the database

This improves scalability and maintainability.

---

#### 2. Prisma ORM with PostgreSQL
- Prisma ensures type-safe database queries
- PostgreSQL (NeonDB) provides reliable relational storage

---

#### 3. Role-Based Access Control (RBAC)
- Implemented using middleware
- Keeps authorization logic separate from business logic
- Ensures clean and reusable permission checks

---

#### 4. Validation with Zod
- Centralized validation schemas
- Prevents invalid data from reaching the database
- Improves API reliability

---

#### 5. Clean Error Handling
- Consistent error responses across endpoints
- Graceful handling of database errors (e.g., duplicate email) 
