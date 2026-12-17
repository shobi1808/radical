import { Staff, Appointment } from "../../model/index/index.js";

const staffResolver = {

  Query: {

    
    staff: async () => {

      return await Staff.findAll({
        order: [["id", "DESC"]],
      });

    },

    
    staffMember: async (_, { id }) => {

      return await Staff.findByPk(id);

    },

  },

  Mutation: {

  
    addStaff: async (_, { input }) => {

      return await Staff.create(input);

    },

    
    updateStaff: async (_, { id, input }) => {

      const member = await Staff.findByPk(id);

      if (!member) {
        throw new Error("Staff member not found");
      }

      await member.update(input);

      return member;

    },

    
    deleteStaff: async (_, { id }) => {

      const member = await Staff.findByPk(id);

      if (!member) {
        throw new Error("Staff member not found");
      }

      
      const appointmentCount = await Appointment.count({
        where: {
          staffId: id,
        },
      });

      if (appointmentCount > 0) {
        throw new Error(
          "This staff member has associated appointments. Please delete those appointments before deleting the staff member."
        );
      }

      
      try {

        await member.destroy();

        return true;

      } catch (error) {

        if (error.name === "SequelizeForeignKeyConstraintError") {
          throw new Error(
            "This staff member has associated records and cannot be deleted."
          );
        }

        throw error;
      }

    },

  },

};

export default staffResolver;