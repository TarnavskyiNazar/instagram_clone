"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(
      "likes",
      {
        id: {
          allowNull: false,
          autoIncrement: true,
          primaryKey: true,
          type: Sequelize.INTEGER,
        },

        userId: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: { model: "users", key: "id" },
          onDelete: "CASCADE",
        },
        postId: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: { model: "posts", key: "id" },
          onDelete: "CASCADE",
        },
        createdAt: { allowNull: false, type: Sequelize.DATE },
        updatedAt: { allowNull: false, type: Sequelize.DATE },
      },
      {
        indexes: [{ unique: true, fields: ["userId", "postId"] }],
      },
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable("likes");
  },
};
