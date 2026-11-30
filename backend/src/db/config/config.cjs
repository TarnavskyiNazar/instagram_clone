require("dotenv").config();

const base = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  dialect: process.env.DB_DIALECT || "mysql",

  dialectOptions:
    process.env.DB_SSL === "true"
      ? {
          ssl: {
            rejectUnauthorized: true,
          },
        }
      : {},
};

module.exports = {
  development: base,
  test: {
    ...base,
    database: `${process.env.DB_NAME}_test`,
  },
  production: base,
};