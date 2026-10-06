import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import sequelize from "../connection.js";

class Notification extends Model<
  InferAttributes<Notification>,
  InferCreationAttributes<Notification>
> {
  declare id: CreationOptional<number>;

  declare recipientId: number;
  declare actorId: number;
  declare type: "like" | "comment" | "follow";
  declare postId: number | null;
  declare read: CreationOptional<boolean>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Notification.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    recipientId: { type: DataTypes.INTEGER, allowNull: false },
    actorId: { type: DataTypes.INTEGER, allowNull: false },
    type: {
      type: DataTypes.ENUM("like", "comment", "follow"),
      allowNull: false,
    },
    read: { type: DataTypes.BOOLEAN, defaultValue: false, allowNull: true },
    postId: { type: DataTypes.INTEGER, allowNull: true },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    modelName: "Notification",
    tableName: "notifications",
  },
);

export default Notification;
