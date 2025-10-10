import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    employee_id : {
        type: String, 
        required : true,
        unique : true
    },

    firstName : {
        type: String,
        required : true,
    },

    lastName : {
        type: String,
        required : true,
    },
    contactNo :{
        type: String,
        required : true,
    },
    
    email :{
        type : String,
        required : true,
        unique : true,
    },

    joined_date :{
        type : Date,
        default : Date.now,
    },

    status :{
        type : Number,
        enum : [0,1], 
        default : 1,
    }
       
});

// Collection name - employee  -" table name"
const Employee = mongoose.model("Employee",employeeSchema);

export default Employee;