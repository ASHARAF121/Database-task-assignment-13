require ('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')
const mongoose = require('mongoose')
const port = 3000;

app.use(express.json())
app.use(cors('*'))

mongoose.connect( process.env.MONGO_URI || 'mongodb://localhost:27017/data').then(() => {
    console.log('connected to mongoDB')
}).catch((err) => {
    console.error('failed to connect to mongoDB',err)
})

const carSchema = new mongoose.Schema({
    name : String,
    model : String,
    brand : String,
    color : String,
    image : String
    



});   

const cars = mongoose.model('cars',carSchema);

app.post('/addPosts', async (req,res)=>{
    const {name,model,brand,color,image}= req.body;
    const newCars = new cars({name,model,brand,color,image});
    await newCars.save();
    res.status(201).send(newCars);
})

app.get('/getPosts', async (req,res)=>{
    const getCars = await cars.find()
    res.send(getCars);
} )

app.delete('/delPosts/:id', async (req,res)=>{
    const {id} = req.params;
    await cars.findByIdAndDelete(id)
    res.status(204).send()
})

app.patch('/posts/:id', async (req,res)=>{
    try{
        const updateCars = await cars.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
            
        )
        if(!cars){
            res.status(404).send({message :'no cars found'})
    }
    
    res.status(200).json(updateCars)
}
catch(error){
    res.status(400).send({message:'failed to update cars'})
}
})





app.listen(port,()=>{
    console.log(`server is running on port : ${port}`)
})