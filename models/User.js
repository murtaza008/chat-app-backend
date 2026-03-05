const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userID:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    userSig:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    lastLogin:{
              type:Date,
        default:null
    }
},{
    timestamps:false
});

const user = mongoose.model('User',userSchema);

module.exports= user;