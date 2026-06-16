# 📝 Architectural Notes: Request Flow & File Responsibilities

This document provides a technical breakdown of how our production-ready Node.js Express API architecture operates. It explains the exact lifecycle of an incoming HTTP request and outlines the separation of concerns implemented across our directory structure.

---

## 🔄 The Lifecycle of an HTTP Request

When a client (like a browser, mobile app, or Postman) interacts with our server, the request does not hit our business logic or database immediately. Instead, it systematically travels through a sequence of dedicated layers. 

Here is the exact step-by-step path a request takes:

```text
[ Client Request ] 
       │
       ▼
1. server.js (Network Gateway)
       │
       ▼
2. src/app.js (Global Middleware Config & Routing Entry)
       │
       ▼
3. src/routes/index.js (Central Routing Gateway)
       │
       ▼
4. src/routes/user.routes.js (Feature-Specific Route Definition)
       │
       ▼
5. src/middlewares/auth.middleware.js (Request Validator/Interceptor)
       │
       ▼
6. src/controllers/user.controller.js (Traffic Cop / Request Parser)
       │
       ▼
7. src/services/user.service.js (Core Business Logic Layer)
       │
       ▼
8. src/models/user.model.js (Data Structure / Database Communication)
```

### Path Breakdown:
1. **Network Layer:** `server.js` listens to the network port and passes the raw connection over to Express (`src/app.js`).

2. **Gateway Layer:** Express processes global security settings and sends the path directly down to the primary router gateway (`src/routes/index.js`).

3. **Routing Layer:** The request matches the specified endpoint paths and runs along to the correct resource route file (`src/routes/user.routes.js`).

4. **Guard/Interceptor Layer:** Before allowing entry to our controller, validation middleware (`src/middlewares/auth.middleware.js`) inspects the input data. If the data is broken or missing, it halts execution immediately and throws an error response.

5. **Coordination Layer:** If the validation passes, the controller (`src/controllers/user.controller.js`) parses the parameters and asks the service layer to perform the operation.

6. **Logic Layer:** The service file (`src/services/user.service.js`) executes the mathematical patterns, validations, or rules, and commands the model layer (`src/models/user.model.js`) to access or modify data.

7. **Response & Safety Cycle:** The data returns backwards to the controller, which forms a clean JSON response package and sends it back to the client. If anything breaks anywhere along this path, execution immediately jumps down to the global error middleware (`src/middlewares/error.middleware.js`) to prevent a hard system crash.

---

## 📂 Structural File Responsibilities

Below is the definitive purpose and functional mandate of every single file within our modular project blueprint:

### 🏢 Root Configurations
* **`package.json`**
    * *Purpose:* The central manifest tracking project dependencies, metadata, and custom scripts.
    * *Crucial Config:* Contains `"type": "module"`, which instructs the native Node.js runtime engine to process modern ES6 modular compilation rules (`import`/`export`) rather than older CommonJS fallback patterns.
* **`.env`**
    * *Purpose:* Stores local, environment-specific key-value pairs (like private database access credentials, operational mode variables, and network port numbers). This file must *never* be committed to public Git control tracking.
* **`server.js`**
    * *Purpose:* The absolute startup entry point for the runtime engine. Its sole responsibility is to bind the network engine to an assigned port and listen for active data streams. Isolating this away from the core Express routing configurations ensures that testing environments remain highly modular.

### ⚙️ Configuration Layer
* **`config/environment.js`**
    * *Purpose:* Reads system environment profiles directly out of `.env` safely. It consolidates these configurations into a single, clean, structured JavaScript object that can be safely imported into other files.

### 📁 Application Kernel (`src/`)
* **`src/app.js`**
    * *Purpose:* Initializes and manages the settings of the Express application instance. It maps out global configurations (such as parsing incoming raw JSON objects), attaches standard routes, handles unmapped 404 route safety blocks, and activates the final error fallback middleware.

### 🔀 Routing Subsystem (`src/routes/`)
* **`src/routes/index.js`**
    * *Purpose:* Acts as a centralized distribution router hub. Instead of clustering multiple routes into `app.js`, this router orchestrates and attaches various feature endpoints (e.g., `/users`, `/products`, `/orders`) cleanly.
* **`src/routes/user.routes.js`**
    * *Purpose:* Explicitly charts and connects specific HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) with their respective middleware validations and terminal controller actions for user management.

### 🛡️ Guard & Interceptor Modules (`src/middlewares/`)
* **`src/middlewares/auth.middleware.js`**
    * *Purpose:* Intercepts request payloads before they reach controllers to execute security and structural data validation checks. It keeps your controllers clean by catching malformed client input early.
* **`src/middlewares/error.middleware.js`**
    * *Purpose:* The master runtime exception handling net. By registering this at the very bottom of the Express middleware stack, any execution failure passed using `next(error)` safely routes here to format a unified, client-friendly JSON error response.

### 🎮 Coordination Layer (`src/controllers/`)
* **`src/controllers/user.controller.js`**
    * *Purpose:* Functions strictly as an HTTP request and response coordinator. It doesn't write data or perform mathematical calculations. It simply strips data components away from incoming HTTP contexts (`req.body`, `req.params`), hands them to the service layer, and translates the output into standard HTTP responses (`200 OK`, `201 Created`).

### 🛠️ Core Business Layer (`src/services/`)
* **`src/services/user.service.js`**
    * *Purpose:* The intellectual home of the architecture. This file contains the strict logic parameters of your application (e.g., calculating metrics, encrypting passwords, formatting metadata). Isolating logic here keeps your codebase highly reusable and simple to run automated Unit Tests against.

### 💾 Data Management Layer (`src/models/`)
* **`src/models/user.model.js`**
    * *Purpose:* Defines the data schema structures and communicates directly with database engines (like MongoDB, PostgreSQL, or MySQL). In this boilerplate, it manages an active in-memory array to simulate database state persistence.