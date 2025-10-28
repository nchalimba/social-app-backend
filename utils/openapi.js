// swagger.js
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { APP_DESCRIPTION, APP_NAME, APP_VERSION } from "./config.js";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: APP_NAME,
      version: APP_VERSION,
      description: APP_DESCRIPTION,
    },
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export function setupSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}
