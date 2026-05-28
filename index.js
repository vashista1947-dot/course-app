const express = require('express') ;
const mongoose = require('mongoose');
require('dotenv').config() ;

const cors = require('cors');

const app = express();
app.use(cors()); 

app.use(express.json()) ;

const adminRouter = require('./routes/admin');
const userRouter = require('./routes/user');

app.use('/admin', adminRouter);
app.use('/user', userRouter);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
   .then(() => console.log("MongoDB connected"))
   .catch((err) => console.log("DB connection error:", err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});