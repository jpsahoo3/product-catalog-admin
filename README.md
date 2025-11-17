# Product Catalog Admin

Full-stack assignment built with:

- **Backend:** Node.js, Express, TypeORM, PostgreSQL, JWT
- **Frontend:** Angular 20 (standalone), Angular Material

## Features

- User CRUD (email + encrypted password)
- Category CRUD (with auto-generated unique ID)
- Product CRUD (each product belongs to a category)
- Product listing with **server-side pagination, sorting, and search**
- **Bulk upload** of products via CSV
- **Product report** download as CSV

---

## 1. Project Structure

```text
product-catalog-admin/
  backend/        # Node.js / Express / TypeORM API
  frontend/       # Angular 20 standalone app
  postman/        # Postman collection JSON
  README.md
  .gitignore
```

## 2. Prerequisites

Install these on your system:

Node.js: v18+ (tested with Node 22)

npm: comes with Node

PostgreSQL: v12+ or newer

Angular CLI: v20+

Install Angular CLI globally:

```bash
npm install -g @angular/cli
```

## 3. Clone the Repository
```bash
git clone https://github.com/<your-username>/product-catalog-admin.git
cd product-catalog-admin
```
Replace <your-username> with your actual GitHub username.


## 4. Backend Setup (backend/)

### 4.1 Create .env

Create the file: backend/.env
```bash
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=product_system
JWT_SECRET=some_secret_here
```

Ensure the DB_USERNAME, DB_PASSWORD, DB_NAME match your local PostgreSQL setup.

Create the DB manually in PostgreSQL:

```bash
CREATE DATABASE product_system;
```
TypeORM auto-generates tables since synchronize: true.

### 4.2 Install backend dependencies

```bash
cd backend
npm install
```

### 4.3 Run backend server

```bash
npm run dev
```

Backend will run at:

http://localhost:3000

Base API URL: http://localhost:3000/api


## 5. Frontend Setup (frontend/)

The Angular application is a standalone Angular 20 app, meaning:

Bootstrapped via bootstrapApplication(AppComponent, appConfig) in main.ts

app.config.ts configures:

```text
routing

HttpClient

browser animations

app.routes.ts defines routes:

/products — product list

/products/new — create product

/products/:id/edit — edit product

/products/bulk-upload — bulk upload
```

### 5.1 Install frontend dependencies

```bash
cd frontend
npm install
```

### 5.2 Run frontend

```bash
npm start
```

Frontend will run at:

http://localhost:4200

This frontend consumes backend APIs from:

http://localhost:3000/api/
...