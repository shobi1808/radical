import {
  Appointment,
  Customer,
  Staff,
} from "../../model/index/index.js";


const appointmentInclude = [
  {
    model: Customer,
    attributes: ["id", "name"],
  },
  {
    model: Staff,
    attributes: ["id", "name"],
  },
];


const validateAppointment = async (
  input,
  existingAppointment = null
) => {
  if (!input.title.trim()) {
    throw new Error("Appointment title is required");
  }

  
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    throw new Error("Invalid appointment date format");
  }

  const date = new Date(
    `${input.date}T00:00:00Z`
  );

  
  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== input.date
  ) {
    throw new Error("Invalid appointment date");
  }

  
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(input.time)) {
    throw new Error("Invalid appointment time");
  }

  
  const isScheduleChanged =
    !existingAppointment ||
    input.date !== existingAppointment.date ||
    input.time !== existingAppointment.time.slice(0, 5);

  
  if (isScheduleChanged) {
    const selectedDateTime = new Date(
      `${input.date}T${input.time}:00+05:30`
    );

    const currentDateTime = new Date();

    if (selectedDateTime <= currentDateTime) {
      throw new Error(
        "Appointment date and time must be in the future"
      );
    }
  }

  
  const customer = await Customer.findByPk(
    input.customerId
  );

  if (!customer) {
    throw new Error("Customer not found");
  }

  
  const staff = await Staff.findByPk(
    input.staffId
  );

  if (!staff) {
    throw new Error("Staff member not found");
  }
};

const appointmentResolver = {
  Query: {
    
    appointments: async () => {
      return await Appointment.findAll({
        include: appointmentInclude,
        order: [["id", "DESC"]],
      });
    },

    appointment: async (_, { id }) => {
      return await Appointment.findByPk(id, {
        include: appointmentInclude,
      });
    },
  },

  Mutation: {
     
    addAppointment: async (_, { input }) => {
      await validateAppointment(input);

      const appointment = await Appointment.create(
        input
      );

      return await Appointment.findByPk(
        appointment.id,
        {
          include: appointmentInclude,
        }
      );
    },

    
    updateAppointment: async (_, { id, input }) => {
      const appointment = await Appointment.findByPk(
        id
      );

      if (!appointment) {
        throw new Error("Appointment not found");
      }

      await validateAppointment(input, appointment);

      await appointment.update(input);

      return await Appointment.findByPk(id, {
        include: appointmentInclude,
      });
    },

    
    cancelAppointment: async (_, { id }) => {
      const appointment = await Appointment.findByPk(
        id
      );

      if (!appointment) {
        throw new Error("Appointment not found");
      }

      await appointment.update({
        status: "Cancelled",
      });

      return await Appointment.findByPk(id, {
        include: appointmentInclude,
      });
    },

  
    deleteAppointment: async (_, { id }) => {
      const appointment = await Appointment.findByPk(
        id
      );

      if (!appointment) {
        throw new Error("Appointment not found");
      }

      await appointment.destroy();

      return true;
    },
  },

  
  Appointment: {
    customerName: (appointment) => {
      return appointment.Customer.name;
    },

    staffName: (appointment) => {
      return appointment.Staff.name;
    },

    time: (appointment) => {
      return appointment.time.slice(0, 5);
    },
  },
};

export default appointmentResolver;