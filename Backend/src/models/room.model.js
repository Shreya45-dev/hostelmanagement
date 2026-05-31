const mongoose=require('mongoose')
const roomSchema=new mongoose.Schema({
  
  
    roomNo: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    capacity: {
      type: Number,
      required: true,
    },

    occupied: {
      type: Number,
      default: 0,
    },
    costperhead:{
      type:Number,
      required:true
    },
   

    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      },
    ],

    status: {
      type: String,
      enum: ["Available", "Full", "Maintenance"],
      default: "Available",
    },
  },
  { timestamps: true }
);


    const roomModel=mongoose.model("room",roomSchema);
    module.exports=roomModel;