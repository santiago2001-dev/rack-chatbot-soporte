// infrastructure/database/models/ButtonModel.ts
import { DataTypes, Model } from "sequelize";
import sequelize from "../sequelize";

export class ButtonModel extends Model {}

ButtonModel.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    step: { type: DataTypes.INTEGER },
    buttonId: { type: DataTypes.STRING },
    title: { type: DataTypes.STRING }
  },
  {
    sequelize,
    tableName: "buttons",
    timestamps: false
  }
);
