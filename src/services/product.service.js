import { cartDBManager } from "../dao/cartDBManager.js";
import { productDBManager } from "../dao/productDBManager.js";

const CartDAO = new cartDBManager(new productDBManager());

class CartService {
  async getCartById(cid) {
    return CartDAO.getProductsFromCartByID(cid);
  }

  async addProduct(cid, pid) {
    return CartDAO.addProductByID(cid, pid);
  }

  async updateCart(cid, products) {
    return CartDAO.updateAllProducts(cid, products);
  }

  async updateProductQuantity(cid, pid, quantity) {
    return CartDAO.updateProductByID(cid, pid, quantity);
  }

  async clearCart(cid) {
    return CartDAO.deleteAllProducts(cid);
  }
}

export default new CartService();


