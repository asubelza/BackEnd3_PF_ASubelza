import ProductService from "../services/product.service.js";

class ProductController {
  async getAll(req, res, next) {
    try {
      const products = await ProductService.getAllProducts(req.query);
      res.json({ status: "success", payload: products });
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const product = await ProductService.getProductById(req.params.pid);
      res.json({ status: "success", payload: product });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      if (req.files) {
        req.body.thumbnails = req.files.map(file => file.path);
      }
      const product = await ProductService.createProduct(req.body);
      res.status(201).json({ status: "success", payload: product });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      if (req.files) {
        req.body.thumbnails = req.files.map(file => file.path);
      }
      const product = await ProductService.updateProduct(req.params.pid, req.body);
      res.json({ status: "success", payload: product });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await ProductService.deleteProduct(req.params.pid);
      res.json({ status: "success", payload: result });
    } catch (error) {
      next(error);
    }
  }
}

export default new ProductController();

