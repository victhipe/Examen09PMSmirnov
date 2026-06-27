const {Schema, model} = require('mongoose');

const orderSchema = new Schema({
    userid: String,
    costFinal: Number,
    status: {type: String, enum:['Принят в обработку', 'Передан в службу доставки', "Доставлен"], default:"Принят в обработку"},
    cart: Array
})
module.exports = model("Order",orderSchema,"Order" );