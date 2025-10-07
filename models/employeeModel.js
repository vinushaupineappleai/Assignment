const mongoose = require('mongoose');

//Create schema
const employeeSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true
        },
        position: {
            type: String,
            required: true
        },
        department: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true
        },
        image: {
            type: String
        }
    }    
);

module.exports = mongoose.model('Employee', employeeSchema);