import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    admin_id : {
        type: String,
        required : true,
        unique : true,
    },

    employee_id : {
        type: String,
        required : true,
        ref : "Employee" , // foriegn key reference to employee table
    },

    password : {
        type : String,
        required : true,
    },

    new_password : {
        type : String,
        required : false,
    },

    profile_img : {
        type : String,
    },

    joined_date : {
        type : Date, 
        default : Date.now,

    },

    status : {
        type : Number,
        enum : [0,1], // 0 = inactive , 1 = active
        default : 1,
    },

});


// Collection name - admin

const Admin = mongoose.model("Admin", adminSchema);

export default Admin;
