const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
require("dotenv").config();

const app = express();
const logger = require("./utils/logger");
const port = process.env.PORT || 5000;

// routes.
const sequelize = require("./config/db");
const productRouter = require("./routes/product");
const homeRouter = require("./routes/home");

//middlewares.
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.use(
  morgan("combined", {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  })
);

app.use("/product", productRouter);
app.use("/", homeRouter);

async function startServer() {
  try {
    await sequelize.sync({ force: false, alter: false });
    logger.info("Database synchronized successfully.");

    const server = app.listen(port, () => {
      logger.info(`Server is running on port ${port}`);
    });

    // Graceful shutdown
    const shutdownHandler = async () => {
      try {
        await sequelize.close();
        logger.info("Database connection successfully closed.");

        server.close(() => {
          logger.info("Server stopped.");
          process.exit(0);
        });
      } catch (error) {
        logger.error("Shutdown failed:", error);
      }
    };

    process.on("SIGINT", shutdownHandler);
    process.on("SIGTERM", shutdownHandler);
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
