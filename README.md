# 🚀 Scalable Node.js Express API Boilerplate (ES Modules)

A production-ready, highly structured folder architecture for building RESTful APIs with Node.js, Express, and native ES6 Modules (`import`/`export`). This architecture strictly implements the **Separation of Concerns** principle, isolating HTTP routing, request interception/middleware validation, controller logic, and business service calculations.

---
## Deyployment : https://my-express-api-eosin.vercel.app/

## 📖 Technical Article & Breakdown
I wrote a comprehensive technical breakdown of this exact architecture, detailing the architectural shift from CommonJS (`require`) to ES Modules (`import`), package configuration setups, and data flow execution on Hashnode.

🔗 **[Read the Full Breakdown on Hashnode](https://dushanidev.hashnode.dev/understanding-es6-modules-in-node-js-import-export-explained-simply)**

---

## 📂 Project Directory Architecture

```text
my-express-api/
├── config/               # System profile initialization & global configurations
├── src/
│   ├── controllers/      # Traffic handlers (processes HTTP request/response payloads)
│   ├── middlewares/      # Request interceptors (Validation guards, global exception handler)
│   ├── models/           # Persistent schema tracking & data mock layers
│   ├── routes/           # Central API endpoints gateway mapping
│   ├── services/         # Core business logic rules & data calculation operations
│   └── app.js            # Express application kernel pipeline configuration
├── server.js             # Application network listener entry point
└── package.json          # Main manifest configuring native "type": "module" compilation
```

---

## ⚙️ Local Setup Instructions

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your local machine (Node.js v20.x or higher is highly recommended).

### 2. Installation
Clone this repository directly using your command terminal:
```bash
git clone [https://github.com/YOUR_USERNAME/my-express-api.git](https://github.com/YOUR_USERNAME/my-express-api.git)
cd my-express-api
```

Install the project dependencies defined in the manifest:
```bash
npm install
```

### 3. Setup Environment Files
Create a local `.env` configuration file in your project root matching the schema keys below:
```env
PORT=3000
NODE_ENV=development
```

### 4. Fire Up the Server
Run the local background engine with native watch execution:
```bash
npm run dev
```

---

## 🧪 Verifying the API Routes

Once the server pipeline is active, you can test the internal feature modules using your web browser or API clients like Postman/Thunder Client.

### 1. Base Endpoint (`GET /`)
Checks the global system uptime connection.
* **URL:** `http://localhost:3000/`

![Base Route Verification](<img width="1918" height="861" alt="Image" src="https://github.com/user-attachments/assets/c4fb4efa-a9e5-4af3-aaf6-f0cca3c59d23" />)

### 2. Get All Users Array (`GET /api/v1/users`)
Fetches the current database records array.
* **URL:** `http://localhost:3000/api/v1/users`
![Get All Users Array]<img width="1918" height="1091" alt="Image" src="https://github.com/user-attachments/assets/0d4bf7b3-06a4-48ae-bd68-462d6aced67f" />

### 3. Global 404 Route Interceptor (`GET /api/v1/wrong-route`)
Catches missing resource paths safely and prints out a unified JSON message instead of a plain-text error page.
* **URL:** `http://localhost:3000/api/v1/wrong-route`

![Error Middleware JSON Output Verification](<img width="1918" height="1085" alt="Image" src="https://github.com/user-attachments/assets/a1c56c4b-d48c-40c8-ac50-c2f34bb4b5fd" />)

---

## 💡 Key Architectural Benefits Demonstrated

* **Native ES Modules Integration:** Operates on the asynchronous, standards-compliant ES6 `import`/`export` engine framework.
* **Isolated Request Pipeline:** Requests scale uniformly from **Routes ➡️ Middlewares ➡️ Controllers ➡️ Services ➡️ Models**.
* **Global Error Catching Safety Net:** Avoids dangerous internal try/catch syntax clutter inside routes by running exceptions through a single centralized error middleware structure.
* **Environment Configuration Shielding:** System configurations are dynamically read, initialized, and validated cleanly through a central export file.
