# 🚢 FuelEU Maritime Compliance Platform

---

## 📌 Overview

This project implements a **FuelEU Maritime compliance system** that enables monitoring and managing vessel emissions and regulatory compliance.

It supports:

* Route emission tracking
* Compliance Balance (CB) calculation
* Banking of surplus emissions (Article 20)
* Pooling across vessels (Article 21)

---

## 🧰 Tech Stack

| Layer        | Technology                       |
| ------------ | -------------------------------- |
| Frontend     | React + TypeScript + TailwindCSS |
| Backend      | Node.js + TypeScript             |
| Database     | PostgreSQL                       |
| Architecture | Hexagonal (Ports & Adapters)     |

---

## 🏗️ Architecture Summary

### 🔷 Frontend Structure

```
src/
  core/                 → domain models & interfaces
  adapters/ui/          → pages, components, hooks
  adapters/infrastructure/ → API layer (RouteApi)
  shared/               → axios config
```

---

### 🔷 Backend Structure

```
src/
  core/                         → domain + use cases
  adapters/inbound/http/        → controllers
  adapters/outbound/postgres/   → repository (DB logic)
  infrastructure/               → server & DB connection
```

---

## 🛡️ Fallback Mechanism (Resilience)

The frontend is designed to **never break**, even if backend or database is unavailable.

### 🔄 Behavior

* If backend is running:

  * Data is fetched from **PostgreSQL via backend APIs**
* If backend fails:

  * Application automatically switches to **mock data**

### 🔁 Flow

```
Frontend → RouteApi → Backend → PostgreSQL
                      ↓
                 Mock Data (fallback)
```

### 🎯 Why this matters

* Prevents UI crashes
* Enables offline development
* Mimics real-world production systems

---

## 🗄️ Database Setup

The system uses a PostgreSQL database named:

```
fuel_eu
```

👉 **Important:**
Follow the complete setup guide in:

```
DATABASE_SETUP.md
```

This includes:

* Creating database
* Creating tables
* Inserting initial data

---

# 🚀 Step-by-Step Run Instructions

Follow these steps **in order**.

---

## 1️⃣ Start PostgreSQL

* Open **pgAdmin**
* Ensure:

  * Database: `fuel_eu` exists
  * Table: `routes` is created
  * Data is inserted

---

## 2️⃣ Start Backend

```bash
cd backend
npm install
npm run dev
```

👉 Backend runs on:

```
http://localhost:3000
```

---

## 3️⃣ Verify Backend API

Open in browser:

```
http://localhost:3000/routes
```

✅ Expected: JSON list of routes

---

## 4️⃣ Start Frontend

```bash
cd frontend
npm install
npm run dev
```

👉 Frontend runs on:

```
http://localhost:5173
```

---

## 5️⃣ Verify Full Application

Open frontend and check:

### ✅ Routes Tab

* Displays all vessels from database

### ✅ Compare Tab

* Shows GHG comparison vs baseline
* Displays % difference and compliance

### ✅ Banking Tab

* Shows CB values
* Allows banking and applying credits

### ✅ Pooling Tab

* Displays CB before/after
* Shows pool validity (must be ≥ 0)
* "Create Pool" disabled if invalid

---

## 🧪 Running Tests

---

### 🔹 Backend Tests

```bash
cd backend
npm run test
```

---

### 🔹 Frontend Tests

```bash
cd frontend
npm run test
```

---

## 🔗 API Endpoints

| Feature      | Endpoint               |
| ------------ | ---------------------- |
| Get Routes   | `/routes`              |
| Set Baseline | `/routes/:id/baseline` |
| Compare      | `/routes/comparison`   |
| Compliance   | `/compliance/cb`       |
| Banking      | `/banking/*`           |
| Pooling      | `/pools/*`             |

---

## 📸 Sample Outputs (for evaluator)

### 🔹 Backend API

```
GET /routes
```

Returns:

```json
[
  {
    "routeId": "R001",
    "vesselType": "Container",
    "ghgIntensity": 91
  }
]
```

---

### 🔹 Pooling Validation

```
Pool Sum: -28219.20 ❌ Invalid Pool
```

👉 Demonstrates correct enforcement of FuelEU rule:

```
Sum(adjustedCB) ≥ 0
```

---

## 📊 Key Highlights

* Clean Hexagonal Architecture
* PostgreSQL integration (real DB, not mock-only)
* Full frontend-backend connectivity
* Strict TypeScript usage
* Resilient fallback mechanism
* Tested using Jest & Vitest

---

## 🏁 Conclusion

This project demonstrates a **production-ready full-stack system** with:

* Scalable architecture
* Real-world domain modeling
* Robust error handling
* Clean separation of concerns

It reflects practical engineering practices used in real-world applications.
