# Netmeds Clone

A comprehensive clone of the Netmeds e-commerce platform built using the Angular framework. This project replicates key user interfaces and functionalities of the online pharmacy website.

## 🚀 Technical Stack

- **Frontend Framework:** Angular CLI v15.2.2
- **Data Management:** Mock API / JSON Server (via `db.json`)
- **Development Language:** TypeScript, HTML, CSS/SCSS

---

## 🛠️ Getting Started

Follow these steps to set up and run the project locally on your machine.

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org) (v16 or v18 recommended for Angular 15)
- [Angular CLI](https://angular.io) (`npm install -g @angular/cli@15.2.2`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Netmeds-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Application

1. **Start the local backend (Mock Database):**
   This application utilizes a local JSON file to serve data. Run the database using `json-server` (install via `npm install -g json-server` if needed):
   ```bash
   json-server --watch db.json --port 3000
   ```

2. **Start the development server:**
   ```bash
   ng serve
   ```

3. **Access the app:**
   Open your browser and navigate to `http://localhost:4200/`. The application will automatically reload if you change any source files.

---

## 📍 Available Working Paths

Once the local development server is running, you can directly access the following feature modules and sections:

| Feature Section | Local URL Path | Description |
| :--- | :--- | :--- |
| **Netmeds First** | `http://localhost:4200/home/netmedsfirst` | Membership loyalty program benefits |
| **Rate Us** | `http://localhost:4200/home/rateus` | Customer feedback and review page |
| **Offers** | `http://localhost:4200/home/offer` | Promotional discounts and coupon codes |
| **Contact Us** | `http://localhost:4200/home/contactus` | Support helpline and query forms |
| **Delivery Information** | `http://localhost:4200/home/delivery` | Order tracking and shipping policy details |

---

## 🔧 Developer Commands

### Code Scaffolding
Run the following command to generate a new component, directive, pipe, service, class, guard, interface, enum, or module:
```bash
ng generate component component-name
```

### Build the Project
To compile the application into deployment-ready build artifacts, run:
```bash
ng build
```
The output files will be stored securely within the `dist/` directory.

### Running Unit Tests
Execute the unit tests via [Karma](https://github.io) by running:
```bash
ng test
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute to the code quality.
