
import { DataTypes } from "sequelize";
import sequelize from "../../config/Database.js";

const Customer = sequelize.define(
  "Customer",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },

    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: true,
        isEmail: true,
      },
    },

    phone: {
      type: DataTypes.STRING(10),
      allowNull: false,
      validate: {
        is: /^[0-9]{10}$/,
      },
    },

    address: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: "customers",
    timestamps: true,
  }
);

export default Customer;
