import swaggerJsdoc from "swagger-jsdoc";
import path from "path";
// Assuming __dirname is correctly exported from constants.js and points to the project root
import { __dirname } from "./constants.js";
console.log(
  "Swagger scanning routes at:",
  path.join(__dirname, "src", "swagger_definitions.json")
);


const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Node.js API Documentation",
      version: "1.0.0",
      description: "API documentation for the backend services.",
    },
    servers: [
      {
        // This is the base URL your API is mounted on
        url: "http://localhost:2019/api/v1",
        description: "Development Server",
      },
    ],
    // The "Authentication" tag is needed for grouping
    tags: [
      {
        name: "Authentication",
        description: "User registration and login related endpoints",
      },
    ],
  },
  // IMPORTANT: These paths must correctly lead to your documentation files
  apis: [
    // path.join(__dirname, "src", "routes", "*.js"), // Finds user.route.js
    // path.join(__dirname, "src/swagger_definitions.json"), // Finds reusable schemas

    path.join(__dirname, "src/routes/*.js"),           // ✅ fixed path for route docs
    path.join(__dirname, "src/swagger_definitions.json") // ✅ fixed path for schema file
    // path.join(__dirname, "src", "app.js"),               // Only needed if global docs are here
  ],
};

const specs = swaggerJsdoc(options);

export default specs;
