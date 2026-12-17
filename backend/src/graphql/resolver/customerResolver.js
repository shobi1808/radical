import { Customer, Appointment } from "../../model/index/index.js";

const customerResolver = {

  Query: {

    
    customers: async () => {
      return await Customer.findAll({
        order: [["id", "DESC"]],
      });
    },

    
    customer: async (_, { id }) => {
      return await Customer.findByPk(id);
    },

  },

  Mutation: {

    
    addCustomer: async (_, { input }) => {
      return await Customer.create(input);
    },

    
    updateCustomer: async (_, { id, input }) => {

      const customer = await Customer.findByPk(id);

      if (!customer) {
        throw new Error("Customer not found");
      }

      await customer.update(input);

      return customer;
    },

    
    deleteCustomer: async (_, { id }) => {

      const customer = await Customer.findByPk(id);

      if (!customer) {
        throw new Error("Customer not found");
      }

      
      const appointmentCount = await Appointment.count({
        where: {
          customerId: id,
        },
      });

      if (appointmentCount > 0) {
        throw new Error(
          "This customer has associated appointments. Please delete those appointments before deleting the customer."
        );
      }

      
      try {

        await customer.destroy();

        return true;

      } catch (error) {

        if (error.name === "SequelizeForeignKeyConstraintError") {
          throw new Error(
            "This customer has associated records and cannot be deleted."
          );
        }

        throw error;
      }

    },

  },

};

export default customerResolver;