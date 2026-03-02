import express from 'express'
import { getAllProducts, getProduct, createProduct, updateProduct, deleteProduct } from '../controllers/productControllers.js'

const routes = express.Router()

// get All Products >> 
routes.route("/").get(getAllProducts)

// get Single Product >> 
routes.route("/:id").get(getProduct)

// Post new Product >>
routes.route("/").post(createProduct)

// Update Product >>
routes.route("/:id").put(updateProduct)

// Delete Product >>
routes.route("/:id").delete(deleteProduct)

export default routes