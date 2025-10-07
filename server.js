const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes')
require('dotenv').config();


const app = express();

// Connect to MongoDB database
mongoose.connect(process.env.MONGO_URI) 
    .then(() => {
        app.listen(process.env.PORT, '0.0.0.0', () => {
            console.log('DB connected uccessfully and listining to ' + process.env.PORT);
        });
    })
    .catch(err => console.log(err));

// Mideleware 
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    console.log('Headers:', req.headers);
    console.log('Query:', req.query);
    console.log('Body:', req.body);
    next();
});

// Configure CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  exposedHeaders: ['Content-Disposition']
}));

app.use(express.json()); // Parse JSON data
app.use('/api/auth', authRoutes);
app.use('/uploads', express.static('uploads'));
app.use('/api/employees', employeeRoutes);

