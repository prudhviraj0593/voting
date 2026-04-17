# 🗳️ Secure Online Voting System

A modern, secure, and responsive full-stack web application designed to facilitate transparent and efficient digital elections. This project was developed as a robust solution for academic or organizational voting needs.

---

## 🌟 Project Overview
The **Secure Online Voting System** provides a digital platform where administrators can manage elections, parties, and candidates, while voters can securely cast their ballots. The system prioritizes data integrity and security through role-based access control and encrypted credentials.

## 🚀 Key Features

### 🔐 Authentication & Security
*   **Secure Registration**: Custom registration flow with automated role assignment (defaulting to Voters).
*   **Single Admin Authority**: Hardened security prevents unauthorized admin registration.
*   **Encrypted Passwords**: Industry-standard **BCrypt** hashing for all user credentials.
*   **Protected Routes**: Results and administrative panels are strictly restricted to authenticated admins.

### 👔 Administrative Controls
*   **Election Management**: Create and manage multiple active elections with detailed descriptions.
*   **Party Management**: Register political parties with custom branding and info.
*   **Candidate Management**: Add candidates to specific elections and link them to parties.
*   **Results Dashboard**: A premium, real-time results interface featuring:
    *   Dynamic vote counting.
    *   Automated winner identification with a "Winner Card."
    *   Visual percentage share and lead statistics.

### 🗳️ Voter Experience
*   **Intuitive Interface**: A clean, modern UI designed for high engagement and ease of use.
*   **One-Vote Guarantee**: Backend logic ensures each voter can only cast one ballot per election.
*   **Real-time Feedback**: Instant confirmation of successful voting.

---

## 🛠️ Tech Stack

### Frontend
*   **React.js (v19)**: Component-based architecture for a dynamic user experience.
*   **Vite**: Next-generation frontend tooling for optimized performance.
*   **Tailwind CSS**: Utility-first CSS framework for premium, responsive design.
*   **React Router**: For seamless single-page application (SPA) navigation.
*   **Axios**: For efficient communication with the backend API.

### Backend
*   **Java Spring Boot (v3.2)**: Robust enterprise-grade framework for the REST API.
*   **Spring Data JPA**: For streamlined database interactions.
*   **Hibernate**: Powerful ORM for database mapping.
*   **MySQL**: Relational database for persistent and reliable data storage.
*   **Maven**: Dependency management and build automation.

---

## 📁 Project Structure

### Backend (`/backend`)
*   `controller/`: REST API endpoints for Users, Elections, Candidates, and Votes.
*   `service/`: Core business logic and validation rules.
*   `entity/`: JPA entities representing the database schema.
*   `repository/`: Interfaces for database CRUD operations.

### Frontend (`/frontend`)
*   `src/pages/`: Main views (Elections, Admin, Results, Login, Register).
*   `src/services/`: API configuration and axios instance.
*   `src/App.jsx`: Global routing and authentication state.

---

## 🚦 How to Run the Project

### Prerequisites
*   Java 17 or higher
*   Node.js & npm
*   MySQL Server

### 1. Backend Setup
1.  Configure your database credentials in `backend/src/main/resources/application.properties`.
2.  Run the application:
    ```bash
    mvn spring-boot:run
    ```

### 2. Frontend Setup
1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```

---

## 🎓 Presentation Guide for Teachers

To give an impressive demonstration, follow these steps:

1.  **Admin Demo**:
    *   Log in with `admin@voting.com` / `admin123`.
    *   Show the **Admin Panel** and create a new Election/Candidate.
    *   Explain how the **Results Page** calculates the winner dynamically.
2.  **Security Demo**:
    *   Log out and try to access `/admin` or `/results` manually to show the **Route Protection**.
    *   Try to register as an **Admin** to show that manual admin registration is blocked.
3.  **Voter Flow**:
    *   Register a new voter account.
    *   Cast a vote and show that the "View Results" link is hidden for voters.
    *   Try to vote again for the same election to show the **One-Vote Constraint**.

---

Developed with ❤️ as a Secure Digital Solution.
