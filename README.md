<p align="center">
  <img src="https://placehold.co/800x200/1e293b/f8fafc?text=FelinaAPI&font=playfair-display" alt="FelinaAPI Logo" width="800" style="border-radius: 10px;">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger">
  <img src="https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/github/stars/mfarrukhjaved-381/practice-nestjs-feline-registry?style=for-the-badge&color=brightgreen" alt="GitHub Stars">
</p>

<h1 align="center">🐾 FelinaAPI</h1>

> A production-ready, high-performance NestJS RESTful API designed for robust feline identity registry, health status tracking, and registry management.

<p align="center">
  <strong>Developed by</strong><br>
  <a href="https://github.com/mfarrukhjaved-381">
    <img src="https://github.com/mfarrukhjaved-381.png?size=80" alt="Muhammad Farrukh Javed" style="border-radius: 50%; width: 80px; height: 80px; margin-top: 10px; border: 2px solid #e2e8f0;">
  </a>
  <br>
  <strong>Muhammad Farrukh Javed</strong>
</p>

---

### 🎯 Scope, Honestly

This project serves as a reference-grade implementation of a clean-architecture NestJS microservice. Out of the box, it provides full, validated CRUD endpoints for managing cat registry records, custom filtering (by breed and age), global validation pipes, and interactive OpenAPI documentation. 

However, it is important to note what this project **DOES NOT** do:
* It does **not** persist data to a physical database (it operates entirely using an in-memory repository).
* It does **not** include authentication (JWT/OAuth2) or role-based access control (RBAC).
* It does **not** handle file uploads for pet pictures.
* It does **not** send emails; it only validates ownership records.

> **Status:** stable / reference microservice template

---

### ⚡ Quick Start

Follow these steps to spin up the registry API locally.

<details>
<summary><b>Option 1: Standard Installation & Development Run (Recommended)</b></summary>

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mfarrukhjaved-381/practice-nestjs-feline-registry.git
   cd practice-nestjs-feline-registry
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the service in watch mode:**
   ```bash
   npm run start:dev
   ```

   The service will boot on port `3000`. You can access the Swagger UI directly at `http://localhost:3000/api`.

</details>

<details>
<summary><b>Option 2: Running Tests</b></summary>

Validate that everything is configured correctly:

* **Run unit tests:**
  ```bash
  npm run test
  ```

* **Run E2E integration tests:**
  ```bash
  npm run test:e2e
  ```

</details>

---

### 🤔 Why This Exists

* **The Problem:** Starting a new NestJS project often leads to boilerplate fatigue. Implementing route structures, validation rules, error handling, unit tests, and matching OpenAPI specs for every domain object wastes critical developmental cycles.
* **The Fix:** **FelinaAPI** showcases a clean, modular setup featuring automated validation rules (`class-validator`), partial update mapping (`@nestjs/swagger` mapping types), strict controller-service segregation, and a preconfigured testing environment.

> [!TIP]
> Use this repository as a boilerplate template for launching other microservice domains by using the CLI generator: `nest g resource <name>`.

---

### 🛠 Architecture

The project follows a standard modular architecture to isolate domain concerns:

```mermaid
graph TD
    Client[HTTP Client] -->|Request| VP[Global Validation Pipe]
    VP -->|Validated DTO| Controller[Cats Controller]
    Controller -->|Service Call| Service[Cats Service]
    Service -->|In-Memory CRUD| Repo[(Memory Store)]
    Service -->|Exception| HTTPError[HTTP Exception Filter]
    HTTPError -->|Format Response| Client
```

---

### 🛠 Customizing What's Produced

You can adapt and extend this project to support a production pipeline:

1. **Database Integration**: Swap the in-memory array in `cats.service.ts` for TypeORM or Mongoose module injection in `cats.module.ts`.
2. **Additional Fields**: Extend the `Cat` schema and the `CreateCatDto` to support medical history, vaccination dates, or microchip identifiers.
3. **Guard Implementation**: Add validation guards on mutating endpoints (`POST`, `PATCH`, `DELETE`) to restrict operations to authorized users.

---

### 📋 Environment Variables

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `PORT`   | No       | Port the server listens on | `3000`  |

---

### 🤝 Contributing

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

### 📝 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
