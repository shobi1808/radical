import Customer from "../customer/Customer.js";
import Staff from "../staff/Staff.js";
import Appointment from "../appointment/Appointment.js";


Customer.hasMany(Appointment, {
  foreignKey: "customerId",
  onDelete: "RESTRICT",
  onUpdate: "CASCADE",
});

Appointment.belongsTo(Customer, {
  foreignKey: "customerId",
});


Staff.hasMany(Appointment, {
  foreignKey: "staffId",
  onDelete: "RESTRICT",
  onUpdate: "CASCADE",
});

Appointment.belongsTo(Staff, {
  foreignKey: "staffId",
});

export { Customer, Staff, Appointment };