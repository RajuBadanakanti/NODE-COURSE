import {products} from '../data/productsData.js'

// GET ALL PRODUCTS 
export const getAllProducts = (req, res) => {
    res.json({success:true, products})
}

// GET SINGLE PRODUCT
export const getProduct = (req, res) => {
    const productId = parseInt(req.params.id)
    const product = products.find(eachPro => eachPro.id === productId)
    if(!product){
        return res.status(404).json({success:false, message:"Product NotFound"})
    }
    res.json({success:true, product})
}

// POST PRODUCT >>
export const createProduct = (req, res) => {
    const {product, price} =  req.body 
    const newPro = {
        id: products.length ? Math.max(...products.map(eachPro => eachPro.id)) + 1 : 1,
        product,
        price
    }
    products.push(newPro)
    res.json({success:true, message:"New Product Created", newPro})
}

// UPDATE PRODUCT >>
export const updateProduct = (req, res) => {
    const productId = parseInt(req.params.id)
    const pro = products.find(eachPro => eachPro.id === productId)
    if(!pro){
        return res.status(404).json({success:false, message:"Update Failed!, Product NotFound"})
    }

    const {product, price} = req.body

    pro.product = product || pro.product 
    pro.price = price || pro.price
    res.json({success:true, message:"Product Updated",productDetails: pro})

}

// DELETE PRODUCT >>
 export const deleteProduct = (req, res) =>{
    const productId = parseInt(req.params.id) 
    const delPro = products.findIndex(eachPro => eachPro.id === productId)
    if(delPro === -1){
        return res.status(404).json({success:false, message:"Product NotFound"})
    } 
    products.splice(delPro, 1)
    res.json({success:true, message:"Product Deleted"})

}