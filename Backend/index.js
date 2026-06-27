const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const Products = require('./Products');
const Users = require('./Users');
const Order = require('./Order');

const app = express();
app.use(cors());
app.use(express.json());

app.get("/products", async(req,res)=>{
    try{
        const product = await Products.find();
        res.status(200).json(product)
    }catch(e){
        console.log(e)
    }
})
app.post("/register", async(req,res)=>{
    try{
        const {email,login,password, fullname, phone} = req.body;
        const emailMatch = await Users.findOne({email});
        if(emailMatch){
            return res.status(400).json({message: 'Почта уже зарегистрована'})
        }
         const loginMatch = await Users.findOne({login});
        if(loginMatch){
            return res.status(400).json({message: 'Логин уже зарегистрован'})
        }
         const phoneMatch = await Users.findOne({phone});
        if(phoneMatch){
            return res.status(400).json({message: 'Телефон уже зарегистрован'})
        }
        const userNew = new Users(
            {email,login,password, fullname, phone}
        )
        await userNew.save();
        res.status(200).json({message: "Вы зарегистровались!"})
    }catch(e){
        console.log(e);
    }
})
app.post("/auth", async(req,res)=>{
    try{
        const {login,password} = req.body;
       
       
         const user = await Users.findOne({login});
        if(!user){
            return res.status(400).json({message: 'Пользователь не найден!'})
        }
        if(user.password !== password){
            return res.status(400).json({message: "Пароли не совпадают!"})
        }
        const token = jwt.sign({id: user._id,role: user.role}, "SECRET_KEY", {expiresIn: "24h"})
        res.status(200).json({message: "Вы войшли в аккаунт!", token})
    }catch(e){
        console.log(e);
    }
})
app.get('/profile/:userid', async(req,res)=>{
    try{
        const id = req.params.userid;
        const user = await Users.findById(id);

        res.status(200).json(user);
    }catch(e){
        console.log(e)
    }
})
app.put('/profile/:userid', async(req,res)=>{
    try{
        const id = req.params.userid;
        const user = req.body;
        await Users.findByIdAndUpdate(id,user,{returnDocument: 'after'})
        res.status(200).json({message:"Данные обновлены!"});
    }catch(e){
        console.log(e)
    }
})

app.post('/order/:userid', async(req,res)=>{
    try{
        const userid = req.params.userid;
        const {costFinal,cart} = req.body;
        const newOrder = new Order({
            userid, costFinal, cart
        })
        await newOrder.save();
        res.status(200).json({message: "Покупка была отправлена, ждите связи с нами"})
    }catch(e){
        console.log(e)
    }
})
app.get('/orderUser/:userid', async(req,res)=>{
    try{
        const userid = req.params.userid;
        const orders = await Order.find({userid})
        res.status(200).json(orders);
    }catch(e){
        console.log(e)
    }
})
app.post('/products', async(req,res)=>{
    try{
        const {name,brand,category,cost, imgSRC} = req.body;
        if(!name || !brand || !category || !cost || !imgSRC){
            return res.status(400).json({message: "Пропишите все поля!"})
        }
        const productsnew = new Products( {name,brand,category,cost, imgSRC});
        await productsnew.save();
        res.status(200).json({message: 'Продукт добавлен'})
    }catch(e){
        console.log(e)
    }
})
async function Start(){
    try{
        await mongoose.connect('mongodb://localhost:27017/StoreSmirnov')
        app.listen(9000,()=>{console.log("Запущен")})
    }catch(e){
        console.log(e)
    }
}
Start();