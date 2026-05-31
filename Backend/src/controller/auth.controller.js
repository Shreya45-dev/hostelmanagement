
const userModel = require("../models/user.model")

const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken')
const roomModel=require("../models/room.model")



// ====================== USER REGISTER ======================
async function registerUser(req, res) {
    const { fullName, email, password, phonenumber } = req.body

    const isUserAlreadyExist = await userModel.findOne({ email })

    if (isUserAlreadyExist) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword,
        phonenumber
    })

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "None"
    })

    return res.status(201).json({
        message: "User registered successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
}


// ====================== USER LOGIN ======================
async function loginUser(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "None"
    })

    return res.status(200).json({
        message: "User logged in successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        },
        token
    })
}


// ====================== LOGOUT USER ======================
function logoutUser(req, res) {
    res.clearCookie("token", {
        httpOnly: true,
        secure: true,
        sameSite: "None"
    });

    return res.status(200).json({
        message: "User logged out successfully"
    })
}
const selectRoom=async(req,res)=>{
    

  try {
    const { id } = req.params;

    // 1. Validate user
    const user = await userModel.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // 2. Validate room exists
    const room = await roomModel.findById(id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    // 3. Check if room is full
    if (room.occupied >= room.capacity) {
      return res.status(400).json({
        message: "Room is full",
      });
    }

    // 4. Optional: prevent re-selection
    if (user.selectRoom) {
      return res.status(400).json({
        message: "You have already selected a room",
      });
    }

    // 5. Assign room to user
    user.selectRoom = id
    await user.save();

    return res.status(200).json({
      message: "Room selected successfully",
      user,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message,
    });
  }
};

const userfind=async(req,res)=>{
    const user=await userModel.findById(req.user._id).populate("selectRoom")
    return res.status(200).json({
        message:"User found successfully",
        user
    })
}
const payRoom = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id);

    if (!user.selectRoom) {
      return res.status(400).json({
        message: "No room selected",
      });
    }

    const room = await roomModel.findById(user.selectRoom);

    if (!room) {
      return res.status(404).json({
        message: "Room not found",
      });
    }

    if (user.isPaid) {
      return res.status(400).json({
        message: "Payment already completed",
      });
    }
    if(room.occupied==room.capacity){
        room.status="Full"
        await room.save()
        return res.status(400).json({
            message: "Room is full, cannot process payment",
        });
    }

    user.isPaid = true;

    room.occupied += 1;
    room.status = room.occupied >= room.capacity ? "Full" : "Available";
    room.students.push(user._id);

    await room.save();
    await user.save();

    res.status(200).json({
      message: "Payment successful",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



/*const payRoom = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id);

    if (!user.selectRoom) {
      return res.status(400).json({ message: "No room selected" });
    }

    if (user.isPaid) {
      return res.status(400).json({ message: "Already paid" });
    }

    const room = await roomModel.findById(user.selectRoom);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    if (room.occupied >= room.capacity) {
      return res.status(400).json({ message: "Room is full" });
    }

    // mark user paid
    user.isPaid = true;
    await user.save();

    // update room safely
    await roomModel.findByIdAndUpdate(room._id, {
      $addToSet: { students: user._id },
      $inc: { occupied: 1 },
      $set: {
        status: room.occupied + 1 >= room.capacity ? "Full" : "Available",
      },
    });

    return res.status(200).json({
      message: "Payment successful",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};*/
//

// ====================== EXPORTS ======================
module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    selectRoom,
    userfind,
    payRoom
}