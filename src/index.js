const express = require('express');
const cors = require('cors');

const app = express();

const mainRouter = require('./routes');

app.use(cors())

app.use(express.json())

app.use('/api' ,mainRouter)

app.use((err,req,res,next)=> {
    res.status(500).json({
        success: false,
        message : err.message || "Server error"
    })
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})

module.exports = app;

