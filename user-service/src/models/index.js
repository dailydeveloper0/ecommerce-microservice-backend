const User = require("./user");
const Role = require("./role");

//Association between Role and User
Role.hasMany(User, { foreignKey: "role_id", onDelete: "SET NULL" });
User.belongsTo(Role, { foreignKey: "role_id" });

module.exports = {
  User,
  Role,
};
