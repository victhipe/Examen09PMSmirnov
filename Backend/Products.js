const {Schema,model} = require('mongoose');

const productSchema = new Schema({
    name: String,
    brand: String,
    category: String,
    cost: Number,
    imgSRC: String
})
module.exports = model("Products", productSchema, "Products");
