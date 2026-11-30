import "dotenv/config";
import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: process.env.DB_DIALECT,

    dialectOptions:
      process.env.DB_SSL === "true"
        ? {
            ssl: {
              rejectUnauthorized: true,
            },
          }
        : {},
  },
);

export default sequelize;