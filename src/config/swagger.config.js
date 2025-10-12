import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.1",
    info: {
      title: "API SAYEF",
      version: "1.0.0",
      description: "API para la tienda de productos eléctricos SAYEF",
    },
    servers: [
      { url: "http://localhost:8080" }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        }
      }
    },
    security: [{ bearerAuth: [] }]
  },
  apis: ["./src/routes/*.js"], // Escanea tus rutas
};

const specs = swaggerJSDoc(options);

export { swaggerUi, specs };

