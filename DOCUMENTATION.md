# Payroll & Social Charges Management System - Complete Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Architecture](#architecture)
5. [Database Schema](#database-schema)
6. [API Endpoints](#api-endpoints)
7. [Components](#components)
8. [Installation & Setup](#installation--setup)
9. [Usage Guide](#usage-guide)
10. [Business Logic](#business-logic)
11. [Social Charges System](#social-charges-system)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)

---

## Project Overview

The **Payroll & Social Charges Management System** is a comprehensive web application designed to manage employee payroll, attendance tracking, project assignments, and social charges calculations. The system provides a modern, user-friendly interface for HR and finance teams to handle complex payroll operations with accuracy and transparency.

### Key Highlights

- **Complete Payroll Management**: Automated salary calculations with leave deductions
- **Social Charges Tracking**: Advanced SC wallet system with negative balance support
- **Multi-Project Support**: Employees can work on multiple projects with different salaries
- **Attendance Management**: Daily attendance tracking with multiple status codes
- **Real-time Calculations**: Automatic payroll and SC calculations
- **Comprehensive Reporting**: Detailed employee profiles and financial reports

---

## Features

### 1. Employee Management
- ✅ Create, read, update, and delete employees
- ✅ Employee master data (name, designation, department, base salary)
- ✅ Employment status tracking (Active/Resigned)
- ✅ Joining date management
- ✅ Employee profile with complete salary breakdown

### 2. Project Management
- ✅ Project creation and management
- ✅ Project description and timeline tracking
- ✅ Start and end date management
- ✅ Project-wise payroll tracking

### 3. Employee-Project Assignments
- ✅ Assign employees to multiple projects
- ✅ Project-specific roles and monthly salaries
- ✅ Assignment start and end dates
- ✅ Multiple active assignments support

### 4. Attendance Management
- ✅ Daily attendance tracking per employee and project
- ✅ Multiple attendance status codes:
  - **P**: Present
  - **W**: Weekend
  - **H**: Holiday
  - **CL**: Casual Leave
  - **SL**: Sick Leave
  - **EL**: Earned Leave
  - **CO**: Compensatory Off
  - **T**: Training
  - **WH**: Work from Home
  - **CD**: Compensatory Day
  - **A**: Absent
- ✅ Vertical monthly calendar view
- ✅ Month navigation (Previous/Next)
- ✅ Project selection per day

### 5. Payroll Management
- ✅ Automated payroll generation
- ✅ Monthly payroll per employee and project
- ✅ Salary calculations based on attendance
- ✅ Leave deductions with SC recovery
- ✅ Social charges calculation (20% of eligible salary)
- ✅ Detailed payroll breakdown:
  - Total workdays
  - Paid days
  - Earned salary
  - Daily salary
  - Social charges earned
  - Social charges withheld
- ✅ Employee detail view with yearly summaries
- ✅ Payroll deletion and regeneration

### 6. Social Charges Management
- ✅ Social Charges ledger tracking
- ✅ SC Balance calculation (running balance)
- ✅ SC Paid tracking (withheld from leaves)
- ✅ SC Earned tracking
- ✅ Negative balance support
- ✅ Mark as Paid/Unpaid functionality
- ✅ Status indicators (Paid/Unpaid)
- ✅ Blue highlighting for paid entries
- ✅ Detailed ledger view with component breakdown

### 7. Dashboard
- ✅ System overview with key statistics
- ✅ Total employees count
- ✅ Active projects count
- ✅ Today's attendance count
- ✅ System status indicators
- ✅ Quick action cards
- ✅ Mobile-responsive navigation

### 8. Reports
- ✅ Employee reports
- ✅ Project reports
- ✅ Payroll reports
- ✅ Attendance reports
- ✅ Social charges reports

---

## Technology Stack

### Frontend
- **Next.js 15.3.5** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Shadcn/ui** - High-quality UI components
- **Lucide React** - Icon library
- **Sonner** - Toast notifications
- **date-fns** - Date manipulation utilities
- **Recharts** - Chart library for visualizations
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma ORM 6.11.1** - Database ORM
- **SQLite** - Database (file-based)
- **TypeScript** - Type-safe backend code

### Development Tools
- **ESLint** - Code linting
- **TypeScript** - Type checking
- **Prisma Studio** - Database GUI

---

## Architecture

### Project Structure

```
FAHAD AGES/
├── src/
│   ├── app/
│   │   ├── api/                    # API routes
│   │   │   ├── employees/
│   │   │   ├── projects/
│   │   │   ├── assignments/
│   │   │   ├── attendance/
│   │   │   ├── payroll/
│   │   │   └── social-charges/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Main dashboard
│   │   └── globals.css             # Global styles
│   ├── components/
│   │   ├── ui/                     # Shadcn/ui components
│   │   ├── EmployeesManagement.tsx
│   │   ├── ProjectsManagement.tsx
│   │   ├── AssignmentsManagement.tsx
│   │   ├── AttendanceManagement.tsx
│   │   ├── PayrollManagement.tsx
│   │   ├── SocialChargesManagement.tsx
│   │   ├── EmployeeProfile.tsx
│   │   └── Reports.tsx
│   ├── lib/
│   │   ├── db.ts                   # Prisma client
│   │   └── utils.ts                # Utility functions
│   └── hooks/                      # Custom React hooks
├── prisma/
│   └── schema.prisma              # Database schema
├── scripts/
│   ├── seed-data.ts               # Database seeding
│   ├── clear-database.ts          # Database cleanup
│   └── mark-weekends.ts           # Weekend marking utility
├── public/                         # Static assets
├── db/                            # SQLite database files
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

### Data Flow

1. **User Interaction** → React Components
2. **Component State** → API Calls (fetch)
3. **API Routes** → Prisma ORM
4. **Prisma** → SQLite Database
5. **Database** → Prisma → API Response
6. **API Response** → Component State Update
7. **State Update** → UI Re-render

### Key Design Patterns

- **Server Components**: Next.js App Router for server-side rendering
- **Client Components**: Interactive UI with React hooks
- **API Routes**: RESTful endpoints for data operations
- **Type Safety**: End-to-end TypeScript with Prisma types
- **Component Composition**: Reusable UI components with Shadcn/ui

---

## Database Schema

### Entity Relationship Diagram

```
Employee (1) ────< (N) EmployeeProjectAssignment (N) >─── (1) Project
    │                                                              │
    │                                                              │
    ├──< (N) Attendance >─────────────────────────────────────────┤
    │                                                              │
    ├──< (N) Payroll >────────────────────────────────────────────┤
    │                                                              │
    └──< (N) SocialChargesLedger >───────────────────────────────┘
```

### Models

#### 1. Employee
```prisma
model Employee {
  id              String   @id @default(cuid())
  fullName        String
  designation     String
  department      String
  baseSalary      Float
  joiningDate     DateTime
  employmentStatus String   @default("Active")
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  assignments     EmployeeProjectAssignment[]
  attendances     Attendance[]
  payrolls        Payroll[]
  socialLedger    SocialChargesLedger[]
}
```

#### 2. Project
```prisma
model Project {
  id          String   @id @default(cuid())
  name        String
  startDate   DateTime
  endDate     DateTime?
  description String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  assignments EmployeeProjectAssignment[]
  attendances Attendance[]
  payrolls    Payroll[]
  socialLedger SocialChargesLedger[]
}
```

#### 3. EmployeeProjectAssignment
```prisma
model EmployeeProjectAssignment {
  id            String   @id @default(cuid())
  employeeId    String
  projectId     String
  role          String
  monthlySalary Float
  startDate     DateTime
  endDate       DateTime?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  employee      Employee @relation(fields: [employeeId], references: [id], onDelete: Cascade)
  project       Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  
  @@index([employeeId])
  @@index([projectId])
}
```

#### 4. Attendance
```prisma
model Attendance {
  id          String   @id @default(cuid())
  employeeId  String
  projectId   String
  date        DateTime
  status      String   // P, W, H, CL, SL, EL, CO, T, WH, CD, A
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  employee    Employee @relation(fields: [employeeId], references: [id], onDelete: Cascade)
  project     Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  
  @@unique([employeeId, date])
  @@index([employeeId])
  @@index([projectId])
  @@index([date])
}
```

#### 5. Payroll
```prisma
model Payroll {
  id                  String   @id @default(cuid())
  employeeId          String
  projectId           String
  month               Int      // 1-12
  year                Int
  totalWorkdays       Int
  paidDays            Int
  earnedSalary        Float
  dailySalary         Float
  
  // Social Charges Calculation
  eligibleDays        Int
  attendanceRatio     Float
  appliedSocialChargesPercent Float
  socialChargesAmount Float
  deferredSocialCharges Float  // Withheld from leaves
  
  // Detailed breakdown
  sickLeaveDays       Int      @default(0)
  casualLeaveDays     Int      @default(0)
  earnedLeaveDays     Int      @default(0)
  otherLeaveDays      Int      @default(0)
  
  createdAt           DateTime @default(now())
  updatedAt           DateTime @updatedAt
  
  employee            Employee @relation(fields: [employeeId], references: [id], onDelete: Cascade)
  project             Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  
  @@unique([employeeId, projectId, month, year])
  @@index([employeeId])
  @@index([projectId])
  @@index([month, year])
}
```

#### 6. SocialChargesLedger
```prisma
model SocialChargesLedger {
  id                    String   @id @default(cuid())
  employeeId            String
  projectId             String
  month                 Int      // 1-12
  year                  Int
  
  // Social Charges components (from payroll)
  earnedSickLeave       Float    @default(0)
  earnedCasualLeave     Float    @default(0)
  earnedEarnedLeave    Float    @default(0)
  earnedOtherPayable    Float    @default(0)
  totalEarned           Float    @default(0)
  
  // Withheld from leaves
  withheldSickLeave     Float    @default(0)
  withheldCasualLeave   Float    @default(0)
  withheldEarnedLeave  Float    @default(0)
  withheldOtherPayable  Float    @default(0)
  totalWithheld         Float    @default(0)
  
  // Payments made
  paidAmount            Float    @default(0)
  
  // Mark as paid status
  isPaid                Boolean  @default(false)
  
  // Running balance
  balance               Float    @default(0)
  
  createdAt             DateTime @default(now())
  updatedAt             DateTime @updatedAt
  
  employee              Employee @relation(fields: [employeeId], references: [id], onDelete: Cascade)
  project               Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  
  @@unique([employeeId, projectId, month, year])
  @@index([employeeId])
  @@index([projectId])
  @@index([month, year])
}
```

#### 7. SocialChargesPayment
```prisma
model SocialChargesPayment {
  id          String   @id @default(cuid())
  employeeId  String
  projectId   String?
  amount      Float
  paymentDate DateTime
  notes       String?
  createdAt   DateTime @default(now())
  
  @@index([employeeId])
  @@index([paymentDate])
}
```

---

## API Endpoints

### Base URL
All API endpoints are prefixed with `/api`

### Employees API

#### GET `/api/employees`
Get all employees with their assignments.

**Response:**
```json
[
  {
    "id": "string",
    "fullName": "string",
    "designation": "string",
    "department": "string",
    "baseSalary": 0,
    "joiningDate": "ISO date",
    "employmentStatus": "Active",
    "assignments": [...]
  }
]
```

#### POST `/api/employees`
Create a new employee.

**Request Body:**
```json
{
  "fullName": "string",
  "designation": "string",
  "department": "string",
  "baseSalary": 0,
  "joiningDate": "ISO date",
  "employmentStatus": "Active"
}
```

#### GET `/api/employees/[id]`
Get a specific employee by ID.

#### PUT `/api/employees/[id]`
Update an employee.

**Request Body:** Same as POST

#### DELETE `/api/employees/[id]`
Delete an employee (cascades to assignments, attendance, payroll).

### Projects API

#### GET `/api/projects`
Get all projects with assignments.

#### POST `/api/projects`
Create a new project.

**Request Body:**
```json
{
  "name": "string",
  "startDate": "ISO date",
  "endDate": "ISO date | null",
  "description": "string"
}
```

#### GET `/api/projects/[id]`
Get a specific project.

#### PUT `/api/projects/[id]`
Update a project.

#### DELETE `/api/projects/[id]`
Delete a project.

### Assignments API

#### GET `/api/assignments`
Get all employee-project assignments.

**Query Parameters:**
- `employeeId` (optional)
- `projectId` (optional)

#### POST `/api/assignments`
Create a new assignment.

**Request Body:**
```json
{
  "employeeId": "string",
  "projectId": "string",
  "role": "string",
  "monthlySalary": 0,
  "startDate": "ISO date",
  "endDate": "ISO date | null"
}
```

#### PUT `/api/assignments/[id]`
Update an assignment.

#### DELETE `/api/assignments/[id]`
Delete an assignment.

### Attendance API

#### GET `/api/attendance`
Get attendance records.

**Query Parameters:**
- `employeeId` (optional)
- `projectId` (optional)
- `month` (optional)
- `year` (optional)

#### POST `/api/attendance`
Create or update attendance record.

**Request Body:**
```json
{
  "employeeId": "string",
  "projectId": "string",
  "date": "ISO date",
  "status": "P" // P, W, H, CL, SL, EL, CO, T, WH, CD, A
}
```

#### PUT `/api/attendance/[id]`
Update attendance record.

#### DELETE `/api/attendance/[id]`
Delete attendance record.

### Payroll API

#### GET `/api/payroll`
Get all payroll records.

**Query Parameters:**
- `employeeId` (optional)
- `projectId` (optional)
- `month` (optional)
- `year` (optional)

#### POST `/api/payroll`
Generate payroll for a specific month/year.

**Request Body:**
```json
{
  "month": 12,
  "year": 2025
}
```

**Response:** Array of generated payroll records

#### DELETE `/api/payroll`
Delete all payroll records for a month/year.

**Request Body:**
```json
{
  "month": 12,
  "year": 2025
}
```

#### GET `/api/payroll/[id]`
Get a specific payroll record.

#### DELETE `/api/payroll/[id]`
Delete a specific payroll record.

### Social Charges API

#### GET `/api/social-charges/ledger`
Get social charges ledger entries.

**Query Parameters:**
- `employeeId` (optional)
- `projectId` (optional)
- `month` (optional)
- `year` (optional)

#### GET `/api/social-charges/ledger/[id]`
Get a specific ledger entry.

#### PATCH `/api/social-charges/ledger/[id]`
Mark ledger entry as paid/unpaid.

**Request Body:**
```json
{
  "isPaid": true
}
```

#### GET `/api/social-charges/payments`
Get all social charges payments.

**Query Parameters:**
- `employeeId` (optional)
- `projectId` (optional)

#### POST `/api/social-charges/payments`
Record a social charges payment.

**Request Body:**
```json
{
  "employeeId": "string",
  "projectId": "string | null",
  "amount": 0,
  "paymentDate": "ISO date",
  "notes": "string | null"
}
```

#### DELETE `/api/social-charges/payments/[id]`
Delete a payment record.

---

## Components

### 1. EmployeesManagement
**Location:** `src/components/EmployeesManagement.tsx`

**Features:**
- List all employees in a table
- Create new employees
- Edit existing employees
- Delete employees
- Search and filter functionality
- Form validation

**Props:** None

**State:**
- `employees`: Array of employee objects
- `loading`: Boolean
- `searchTerm`: String
- `dialogOpen`: Boolean
- `editingEmployee`: Employee object or null

### 2. ProjectsManagement
**Location:** `src/components/ProjectsManagement.tsx`

**Features:**
- List all projects
- Create new projects
- Edit projects
- Delete projects
- Search functionality

**Props:** None

### 3. AssignmentsManagement
**Location:** `src/components/AssignmentsManagement.tsx`

**Features:**
- View all employee-project assignments
- Create new assignments
- Edit assignments
- Delete assignments
- Filter by employee or project

**Props:** None

### 4. AttendanceManagement
**Location:** `src/components/AttendanceManagement.tsx`

**Features:**
- Vertical monthly calendar view
- Employees as rows, days as columns
- Month navigation (Previous/Next)
- Status dropdowns for each day
- Project selection per day
- All attendance status codes supported

**Props:** None

**State:**
- `attendance`: Map of attendance records
- `employees`: Array of employees
- `projects`: Array of projects
- `currentMonth`: Number (1-12)
- `currentYear`: Number

### 5. PayrollManagement
**Location:** `src/components/PayrollManagement.tsx`

**Features:**
- Generate payroll for a month/year
- View all payroll records
- Employee detail view with yearly summary
- Payroll table with SC breakdown
- Delete payroll records
- Summary cards (SC Earned, SC Paid, SC Balance)

**Props:** None

**State:**
- `payrolls`: Array of payroll records
- `loading`: Boolean
- `selectedMonth`: Number
- `selectedYear`: Number
- `selectedEmployee`: Employee object or null

### 6. SocialChargesManagement
**Location:** `src/components/SocialChargesManagement.tsx`

**Features:**
- View social charges ledger
- Summary cards (SC Earned, SC Paid, SC Balance)
- Mark entries as Paid/Unpaid
- Status indicators
- Blue highlighting for paid entries
- Detailed ledger view
- Filter by month, year, employee, project
- Search functionality

**Props:** None

**State:**
- `ledger`: Array of ledger entries
- `employees`: Array of employees
- `projects`: Array of projects
- `loading`: Boolean
- `selectedMonth`: Number
- `selectedYear`: Number
- `filterEmployee`: String
- `filterProject`: String
- `searchTerm`: String

### 7. EmployeeProfile
**Location:** `src/components/EmployeeProfile.tsx`

**Features:**
- Complete employee information
- Project assignments
- Yearly salary summary
- Monthly SC breakdown
- Attendance statistics

**Props:**
- `employeeId`: String

### 8. Reports
**Location:** `src/components/Reports.tsx`

**Features:**
- Employee reports
- Project reports
- Payroll reports
- Attendance reports
- Social charges reports

**Props:** None

---

## Installation & Setup

### Prerequisites

- **Node.js** 18+ (recommended: 20+)
- **npm** or **yarn** or **bun**
- **Git** (for cloning)

### Step 1: Clone or Navigate to Project

```bash
cd "/Users/fahadbangash/Downloads/FAHAD AGES"
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Setup

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./db/custom.db"
```

### Step 4: Database Setup

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

### Step 5: Seed Database (Optional)

```bash
# Run seed script
npx tsx scripts/seed-data.ts
```

### Step 6: Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Step 7: Access Prisma Studio (Optional)

```bash
npx prisma studio
```

This opens a GUI to view and edit database records at `http://localhost:5555`

---

## Usage Guide

### 1. Setting Up Employees

1. Navigate to **Employees** section
2. Click **Add Employee**
3. Fill in the form:
   - Full Name
   - Designation
   - Department
   - Base Salary
   - Joining Date
   - Employment Status
4. Click **Save**

### 2. Creating Projects

1. Navigate to **Projects** section
2. Click **Add Project**
3. Fill in:
   - Project Name
   - Start Date
   - End Date (optional)
   - Description
4. Click **Save**

### 3. Assigning Employees to Projects

1. Navigate to **Assignments** section
2. Click **Add Assignment**
3. Select:
   - Employee
   - Project
   - Role
   - Monthly Salary (project-specific)
   - Start Date
   - End Date (optional)
4. Click **Save**

### 4. Recording Attendance

1. Navigate to **Attendance** section
2. Select the month and year using navigation buttons
3. For each employee and day:
   - Select the attendance status from dropdown
   - Select the project for that day
4. Changes are saved automatically

**Attendance Status Codes:**
- **P**: Present
- **W**: Weekend
- **H**: Holiday
- **CL**: Casual Leave
- **SL**: Sick Leave
- **EL**: Earned Leave
- **CO**: Compensatory Off
- **T**: Training
- **WH**: Work from Home
- **CD**: Compensatory Day
- **A**: Absent

### 5. Generating Payroll

1. Navigate to **Payroll** section
2. Select the month and year
3. Click **Generate Payroll**
4. The system will:
   - Calculate salaries for all employees
   - Calculate social charges
   - Handle leave deductions
   - Create payroll records
   - Update social charges ledger

### 6. Managing Social Charges

1. Navigate to **Social Charges** section
2. View the summary cards:
   - **SC Earned**: Total social charges earned
   - **SC Paid**: Total social charges withheld (from leaves)
   - **SC Balance**: Running balance (can be negative)
3. View ledger entries in the table
4. Mark entries as **Paid** or **Unpaid** using the action buttons
5. Paid entries are highlighted in blue
6. Click the eye icon to view detailed breakdown

### 7. Viewing Employee Profiles

1. In **Payroll** section, click the employee name
2. View complete information:
   - Employee details
   - Project assignments
   - Yearly salary summary
   - Monthly SC breakdown
   - Attendance statistics

---

## Business Logic

### Payroll Calculation

#### 1. Daily Salary Calculation
```
Daily Salary = Monthly Salary / Total Workdays in Month
```

#### 2. Eligible Days for Social Charges
Eligible days include:
- **P** (Present)
- **W** (Weekend)
- **H** (Holiday)
- **T** (Training)
- **WH** (Work from Home)

#### 3. Attendance Ratio
```
Attendance Ratio = Eligible Days / Total Workdays
```

#### 4. Applied Social Charges Percentage
```
Applied SC % = Attendance Ratio × 20%
```

#### 5. Social Charges Amount
```
SC Amount = Earned Salary × Applied SC %
```

#### 6. Leave Deductions
Leaves that reduce SC:
- **CL** (Casual Leave)
- **SL** (Sick Leave)
- **EL** (Earned Leave)
- **CO** (Compensatory Off)
- **CD** (Compensatory Day)

#### 7. Deferred Social Charges (SC Paid)
```
Deferred SC = Daily Salary × Leave Days × 20%
```

#### 8. Earned Salary
```
Earned Salary = Daily Salary × Paid Days
```

**Note:** Salary is always paid in full. Leave deductions are recovered from Social Charges, not from salary.

### Social Charges Components

Social Charges (20% total) are broken down as:
- **Sick Leave (SL)**: 1.67%
- **Casual Leave (CL)**: 1.67%
- **Earned Leave (EL)**: 8.33%
- **Other Payable**: 8.33%

---

## Social Charges System

### Core Concept

Social Charges act as a **running balance wallet** for each employee/project combination.

### SC Balance Formula

```
SC Balance = ROUND(Previous Balance + SC Earned - SC Paid, 0)
```

**Key Points:**
- **SC Earned**: Social charges earned in the period (from payroll)
- **SC Paid**: Social charges consumed due to leave (withheld amount)
- **Previous Balance**: Balance from previous month (excluding paid entries)
- **Admin Paid**: NOT included in balance calculation
- **Negative Balance**: Allowed and supported

### Status Rules

- **Paid**: When SC Balance = 0 OR `isPaid` flag is true
- **Unpaid**: When SC Balance ≠ 0 AND `isPaid` flag is false

### Mark as Paid/Unpaid

- Clicking **Mark Paid** sets `isPaid = true` and balance = 0
- Clicking **Mark Unpaid** sets `isPaid = false` and recalculates balance
- Paid entries are highlighted in **blue**
- Paid entries are excluded from running balance calculations

### Rounding Rules

- All monetary values are rounded to **whole numbers** (no decimals)
- Rounding is applied:
  - After each calculation step
  - Before storing in database
  - Before displaying in UI

### Example Calculation

**Month 1:**
- SC Earned: 5,871 PKR
- SC Paid (withheld): 14,677 PKR
- SC Balance: 5,871 - 14,677 = **-8,806 PKR** (Negative)

**Month 2:**
- Previous Balance: -8,806 PKR
- SC Earned: 5,871 PKR
- SC Paid: 0 PKR
- SC Balance: -8,806 + 5,871 - 0 = **-2,935 PKR**

### Negative Balance Handling

- Negative balances are **allowed** and represent SC advance
- Negative balance indicates social charges advance adjusted against salary
- Tooltip shows: "Negative balance indicates social charges advance adjusted against salary."
- Displayed in **red** color

---

## Deployment

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Environment Variables

Ensure `.env` file contains:
```env
DATABASE_URL="file:./db/custom.db"
NODE_ENV="production"
```

### Database Migration

For production, use migrations instead of `db push`:

```bash
# Create migration
npm run db:migrate

# Apply migrations
npx prisma migrate deploy
```

### Docker Deployment (Optional)

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build
RUN npm run db:generate

EXPOSE 3000

CMD ["npm", "start"]
```

### Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure `DATABASE_URL`
- [ ] Run database migrations
- [ ] Generate Prisma Client
- [ ] Build the application
- [ ] Test all API endpoints
- [ ] Verify database connectivity
- [ ] Set up backup strategy for database
- [ ] Configure reverse proxy (if needed)
- [ ] Set up SSL/TLS certificates
- [ ] Configure logging
- [ ] Set up monitoring

---

## Troubleshooting

### Common Issues

#### 1. Database Connection Error

**Error:** `PrismaClientInitializationError: Unable to open the database file`

**Solution:**
- Ensure `.env` file exists with `DATABASE_URL="file:./db/custom.db"`
- Check if `db` directory exists
- Run `npm run db:push` to create database
- Restart development server

#### 2. Prisma Client Not Generated

**Error:** `Cannot find module '@prisma/client'`

**Solution:**
```bash
npm run db:generate
```

#### 3. API Route Errors

**Error:** `Failed to fetch`

**Solution:**
- Check if development server is running
- Verify API route exists
- Check browser console for detailed errors
- Verify database connection

#### 4. TypeScript Errors

**Error:** Type errors in components

**Solution:**
```bash
# Regenerate Prisma types
npm run db:generate

# Restart TypeScript server in IDE
```

#### 5. Build Errors

**Error:** Build fails

**Solution:**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules
npm install

# Regenerate Prisma Client
npm run db:generate

# Rebuild
npm run build
```

### Database Issues

#### Clear All Data

```bash
npx tsx scripts/clear-database.ts
```

#### Reset Database Schema

```bash
npm run db:reset
```

#### View Database

```bash
npx prisma studio
```

### Performance Issues

1. **Slow Queries**: Add database indexes (already included in schema)
2. **Large Datasets**: Implement pagination in API routes
3. **Memory Issues**: Optimize component re-renders with React.memo

---

## Additional Resources

### Scripts

#### Seed Database
```bash
npx tsx scripts/seed-data.ts
```

#### Mark Weekends
```bash
npx tsx scripts/mark-weekends.ts
```

#### Clear Database
```bash
npx tsx scripts/clear-database.ts
```

### Documentation Files

- `README.md` - Quick start guide
- `SOCIAL_CHARGES_POLICY.md` - Social charges policy details
- `SOCIAL_CHARGES_FINAL.md` - Final SC implementation
- `PAYROLL_FIX_SUMMARY.md` - Payroll fixes summary
- `IMPLEMENTATION_SUMMARY.md` - Implementation details

### Support

For issues or questions:
1. Check this documentation
2. Review error messages in console
3. Check Prisma logs
4. Verify database state with Prisma Studio

---

## Version History

### Current Version: 0.1.0

**Features:**
- Complete payroll management
- Social charges system with negative balance support
- Multi-project employee assignments
- Attendance tracking
- Employee profiles
- Dashboard with statistics
- Mobile-responsive design

**Last Updated:** December 2025

---

## License

This project is private and proprietary.

---

**End of Documentation**

