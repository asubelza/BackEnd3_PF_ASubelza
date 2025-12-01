import productModel from "./models/product.model.js";

class ProductDBManager {

    async getAllProducts(params) {
        const paginateOptions = {
            page: params.page ? parseInt(params.page) : 1,
            limit: params.limit ? parseInt(params.limit) : 10,
        };

        if (params.sort === 'asc') paginateOptions.sort = { price: 1 };
        else if (params.sort === 'desc') paginateOptions.sort = { price: -1 };

        let filter = {};
        if (params.query) {
            if (params.query.toLowerCase() === 'available') {
                filter.status = true;
            } else {
                filter.category = { $regex: params.query, $options: "i" };
            }
        }

        const products = await productModel.paginate(filter, paginateOptions);

        products.prevLink = products.hasPrevPage ? 
            `http://localhost:8080/products?page=${products.prevPage}` : null;
        products.nextLink = products.hasNextPage ? 
            `http://localhost:8080/products?page=${products.nextPage}` : null;

        if (products.prevLink && paginateOptions.limit !== 10) {
            products.prevLink += `&limit=${paginateOptions.limit}`;
        }
        if (products.nextLink && paginateOptions.limit !== 10) {
            products.nextLink += `&limit=${paginateOptions.limit}`;
        }

        if (products.prevLink && paginateOptions.sort) {
            products.prevLink += `&sort=${params.sort}`;
        }
        if (products.nextLink && paginateOptions.sort) {
            products.nextLink += `&sort=${params.sort}`;
        }

        return products;
    }

    async getProductByID(pid) {
        const product = await productModel.findOne({_id: pid});

        if (!product) throw new Error(`El producto ${pid} no existe!`);

        return product;
    }

    async createProduct(product) {
        const {title, description, code, price, stock, category, thumbnails} = product;

        if (!title || !description || !code || !price || !stock || !category) {
            throw new Error('Error al crear el producto');
        }

        return await productModel.create({title, description, code, price, stock, category, thumbnails});  
    }

    async updateProduct(pid, productUpdate) {
        return await productModel.updateOne({_id: pid}, productUpdate);
    }

    async deleteProduct(pid) {
        const result = await productModel.deleteOne({_id: pid});

        if (result.deletedCount === 0) throw new Error(`El producto ${pid} no existe!`);

        return result;
    }
}

export default ProductDBManager;
