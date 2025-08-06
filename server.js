require('dotenv').config()
const express = require("express");
const connectTodb = require("./database/db");
const bookRoutes = require('./routes/book-routes')

const app = express();
const PORT = process.env.PORT || 3000;

//connect to our database
connectTodb();

//middleware -> express.json()
app.use(express.json());

//routes here
// {/api/books/get or /api/books/get/2}
app.use('/api/books', bookRoutes);


app.listen(PORT, ()=>{
    console.log(`Servver is running on PORt ${PORT}`);
});