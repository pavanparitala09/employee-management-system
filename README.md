# Employee Management System 🚀

A modern, full-stack Employee Management System built with a **React + Vite** frontend and a **Spring Boot** backend, using **MySQL** for data persistence. This web application allows HR managers to perform CRUD operations (Create, Read, Update, Delete) on employee data.

---

## Features ✨

* **Visual HR Dashboard**: At-a-glance metrics for total employees, API connectivity, and database status.
* **Colleague Directory**: A clean, glassmorphic table displaying employee IDs, names, and contact emails.
* **Interactive Controls**: Add, edit, and delete employee profiles with inline actions and modals.
* **Instant Filters**: Real-time search/filter capabilities as you type.
* **Input Validation**: Frontend-enforced formatting checks for names and email addresses.
* **Toast Alerts**: Seamless, animated status notifications for every operation.
* **Theme Customization**: Responsive glassmorphic layout with fully integrated Light and Dark mode options.

---

## Tech Stack 🛠️

* **Frontend**: React (Vite), Bootstrap 5, Bootstrap Icons, Axios, Lucide Icons
* **Backend**: Spring Boot (Java 21), Spring Data JPA, Hibernate
* **Database**: MySQL 8.0

---

## Project Structure

The project is structured into two main components:
1. **[EmployeeManagementSystem](file:///d:/Projects/Employee-Management-Sys-main/EmployeeManagementSystem)**: The Spring Boot backend application.
2. **[employee-management-frontend](file:///d:/Projects/Employee-Management-Sys-main/EmployeeManagementSystem/employee-management-frontend)**: The React + Vite frontend application.

---

## Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
* **Java JDK 21**
* **Node.js** (including npm)
* **MySQL Server** (running locally on port `3306`)

---

### Step 1: Database Setup

1. Start your local MySQL instance.
2. Connect to MySQL and create the target database:
   ```sql
   CREATE DATABASE IF NOT EXISTS employee;
   ```
3. Update the database credentials in the backend configurations [application.properties](file:///d:/Projects/Employee-Management-Sys-main/EmployeeManagementSystem/src/main/resources/application.properties) if necessary (currently configured for user `root` with password `root`).

---

### Step 2: Running the Spring Boot Backend

The backend runs on port `8085` to avoid ports occupied by local databases (such as Oracle Listener on `8080`).

1. Open your terminal in the backend root directory `EmployeeManagementSystem`.
2. Run the application:
   ```bash
   ./mvnw.cmd spring-boot:run
   ```
   *(On macOS/Linux, use `./mvnw spring-boot:run`)*

---

### Step 3: Running the React Frontend

The frontend is served on port `5173`.

1. Open a new terminal in the `employee-management-frontend` directory.
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173` to interact with the application.
