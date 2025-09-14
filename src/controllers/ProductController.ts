import * as productService from '../services/ProductService.js';

export const productController = {
    getProducts : async(req:any,res:any)=>res.json(await productService.getAllProducts()),
    getProduct : async(req:any,res:any)=>res.json(await productService.getProductById(req.params.id)),
    createProduct : async(req:any,res:any)=>res.json(await productService.createProduct(req.body)),
}