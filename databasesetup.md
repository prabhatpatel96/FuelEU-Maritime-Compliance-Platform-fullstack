# 🗄️ Database Setup & Execution Guide

This document explains how to set up **PostgreSQL** and run the backend for the FuelEU Maritime Compliance Platform.

---

## 📌 Prerequisites

Ensure you have the following installed:

* Node.js (v18+)
* PostgreSQL (v16+ recommended)
* pgAdmin (comes with PostgreSQL)

---

## 🚀 Step 1: Start PostgreSQL

After installation:

* Open **pgAdmin 4**
* Enter your PostgreSQL password

---

## 🚀 Step 2: Create Database

1. Right-click **Databases**
2. Click **Create → Database**
3. Enter:

```sql id="n8d5ks"
fuel_eu
```

4. Click **Save**

---

## 🚀 Step 3: Create Table

Open **Query Tool** inside `fuel_eu` database and run:

```sql id="i1l0pm"
CREATE TABLE routes (
  route_id VARCHAR PRIMARY KEY,
  vessel_type VARCHAR,
  fuel_type VARCHAR,
  year INT,
  ghg_intensity FLOAT,
  fuel_consumption FLOAT,
  distance FLOAT,
  total_emissions FLOAT,
  is_baseline BOOLEAN DEFAULT FALSE
);
```

---

## 🚀 Step 4: Insert Initial Data

Run the following:

```sql id="avc3qp"
INSERT INTO routes VALUES
('R001','Container','HFO',2024,91.0,5000,12000,4500,true),
('R002','BulkCarrier','LNG',2024,88.0,4800,11500,4200,false),
('R003','Tanker','MGO',2024,93.5,5100,12500,4700,false),
('R004','RoRo','HFO',2025,89.2,4900,11800,4300,false),
('R005','Container','LNG',2025,90.5,4950,11900,4400,false);
```

---

## 🚀 Step 5: Verify Data

```sql id="jrb7o8"
SELECT * FROM routes;
```

You should see **5 rows**.

---

## 🚀 Step 6: Configure Backend Connection

Open:

```txt id="m6pfp6"
backend/src/infrastructure/db/db.ts
```

Update:

```ts id="p7z3y9"
export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "fuel_eu",
  password: "YOUR_PASSWORD",
  port: 5432,
});
```

👉 Replace `YOUR_PASSWORD` with your PostgreSQL password.

---

## 🚀 Step 7: Install Dependencies

```bash id="lqg3j6"
cd backend
npm install
```

---

## 🚀 Step 8: Run Backend

```bash id="0n3tjq"
npm run dev
```

You should see:

```txt id="i4g7hs"
Server running on port 3000
```

---

## 🚀 Step 9: Test API

Open in browser:

```txt id="b1t8ns"
http://localhost:3000/routes
```

👉 You should see route data from PostgreSQL.

---

## ⚠️ Troubleshooting

### ❌ Error: password authentication failed

* Check password in `db.ts`
* Ensure PostgreSQL is running

---

### ❌ Error: database does not exist

* Ensure `fuel_eu` is created

---

### ❌ Error: relation "routes" does not exist

* Run the `CREATE TABLE` query again

---

### ❌ Backend returns 500

* Check terminal logs
* Verify DB connection

---

## 🎯 Notes

* PostgreSQL is used as the primary data source
* No mock data is used in production mode
* Tests use mocked repositories (no DB dependency)

---

## 🏁 Conclusion

After completing these steps, your backend will be fully connected to PostgreSQL and ready to serve real data to the frontend.
