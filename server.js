const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const { error } = require('console');
const app=express();

const PORT = process.env.PORT || 8000;

app.use(express.static('public'));

app.use(express.urlencoded({extended:true}));
app.use(express.json());

mongoose.connect("mongodb+srv://kalpna:xjbiZnAIbVLUTRnj@cluster0.eqwffvd.mongodb.net/kdportfolio")
.then(()=>{
    console.log('your mongoose connect');
})
.catch((err) => {
  console.log(err);
});
// mongoose.Schema
const contactSchema = new mongoose.Schema({
    name:String,
    emailaddress:String,
    number:String,
    emailsubject:String,
    message:String,

});
// model 
const Contact = mongoose.model('kd portfolio', contactSchema);



app.get('/',(req,res)=>{
   res.sendFile(path.join(__dirname, 'public', 'index.html'));
})

app.post('/contact',async(req,res)=>{
   const{name,emailaddress, number,emailsubject,message}=req.body;
   await Contact.create({
    name,
    emailaddress,
    number,
    emailsubject,
    message,
   });
//    res.send=alert(`best of luck ${name} your form will be submit`);
res.send(`
    <h1>Thanks ${name} Your mesage will be successful</h1>
    <p>Your message has been submitted.</p>
  `);

})

.listen(PORT,()=>{
  console.log(`best of luck  http://localhost:${PORT}`);
})
