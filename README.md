# Node.js GraphQL API Demo (User Service)

## 🌟 Overview
This project serves as a minimal, non-proprietary demonstration of building a scalable backend API using the **Node.js** ecosystem. It features a **GraphQL endpoint** implemented with **Express.js** and **express-graphql**.

This architecture reflects my experience in designing and developing optimized APIs for enterprise-level full-stack applications.

## 🛠 Technology Stack
* Node.js (Backend Runtime)
* Express.js (Server Framework)
* GraphQL (Query Language)

## 🚀 How to Run
1.  Clone the repository.
2.  Run `npm install` to install dependencies.
3.  Run `node server.js`.
4.  Open your browser to `http://localhost:4000/graphql` to access the GraphiQL interface and test the API.

## Example Queries

### 1. Fetch All Users
```graphql
query {
  users {
    id
    fullName
    role
  }
}
