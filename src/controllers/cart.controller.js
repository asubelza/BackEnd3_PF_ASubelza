import CartService from "../services/cart.service.js";
import TicketService from "../services/ticket.service.js";
import TicketDTO from "../dto/ticket.dto.js";

class CartController {
  async addProduct(req, res, next) {
    try {
      const { cid, pid } = req.params;
      const result = await CartService.addProductToCart(cid, pid);
      res.json({ status: "success", payload: result });
    } catch (error) {
      next(error);
    }
  }

  async purchase(req, res, next) {
    try {
      const { cid } = req.params;
      const purchaserEmail = req.user.email;

      const { totalAmount, purchasedProducts, unprocessedProductIds, remainingProducts } =
        await CartService.purchaseCart(cid, purchaserEmail);

      // Crear ticket
      const ticket = await TicketService.createTicket(totalAmount, purchaserEmail);

      res.json({
        status: "success",
        message: "Compra finalizada correctamente",
        ticket,
        purchasedProducts,
        unprocessedProductIds,
        remainingProducts
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new CartController();

