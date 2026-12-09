const { Model, DataTypes } = require("sequelize");
const bcrypt = require("bcrypt");
const sequelize = require("../config/connection");

const withScheme = (link) => {
  const trimmed = typeof link === "string" ? link.trim() : link;
  if (!trimmed || /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

class Trip extends Model {}

Trip.init(
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    trip_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    company_id: {
      type: DataTypes.INTEGER,
      references: {
        model: "companies",
        key: "id",
      },
    },
    trip_link: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isUrl: true,
      },
      // Keep a scheme on links, so "www.example.com" isn't treated as a
      // path on this site. The getter also covers rows saved before this.
      get() {
        return withScheme(this.getDataValue("trip_link"));
      },
      set(value) {
        this.setDataValue("trip_link", withScheme(value));
      },
    },
    img_src: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "/images/placeholder.jpg",
    },
    trip_description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    traveller_num: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    hooks: {},
    sequelize,
    timestamps: false,
    freezeTableName: false,
    underscored: true,
    modelName: "trips",
  }
);

module.exports = Trip;
