import TicketModel from "../dao/models/ticket.model.js";

const TicketService = {
  createTicket: async ({ purchaser, amount, products }) => {
    const ticket = await TicketModel.create({
      code: `TCK-${Date.now()}`,
      purchase_datetime: new Date(),
      amount,
      purchaser,
      products
    });
    return ticket;
  },

  getTicketById: async (tid) => {
    const ticket = await TicketModel.findById(tid);
    if (!ticket) throw new Error(`Ticket ${tid} no encontrado`);
    return ticket;
  },

  getAllTickets: async () => {
    return await TicketModel.find();
  }
};

export default TicketService;



