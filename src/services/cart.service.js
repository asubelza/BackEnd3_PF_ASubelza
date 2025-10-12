import { cartDBManager } from "../dao/cartDBManager.js";
import { productDBManager } from "../dao/productDBManager.js";

const CartService = new cartDBManager(new productDBManager());

export default CartService;
