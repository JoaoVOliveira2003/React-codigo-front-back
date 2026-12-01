import { DataTypes, Model } from "sequelize";
import type { CreationOptional, InferAttributes, InferCreationAttributes } from "sequelize";
import { conecta } from "../config/database";

export class Tarefa extends Model<InferAttributes<Tarefa>, InferCreationAttributes<Tarefa>> {
  declare cod_tarefa: CreationOptional<number>;
  declare titulo_tarefa: string;
  declare desc_tarefa: string | null;
  declare ativo: CreationOptional<boolean>;
}

Tarefa.init(
  {
    cod_tarefa: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo_tarefa: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    desc_tarefa: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    sequelize: conecta,
    tableName: "tarefa",
    timestamps: false,
  }
);

export default Tarefa;
