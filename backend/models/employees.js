const mongoose = require('mongoose')

const EmployeeSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 50
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      minlength: 8
    },

    role: {
      type: String,
      enum: ["EMPLOYEE", "MANAGER"],
      default: "EMPLOYEE"
    },

    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manager",
      required: false
    },

    isActive: {
      type: Boolean,
      default: true
    },

    leaveBalance: {
      type: Number,
      required: true,
      default: () => Number(process.env.INITIAL_LEAVE_BALANCE || 20),
      min: 0
    },

  },
  {
    timestamps: true
  })

module.exports = mongoose.model("Employees", EmployeeSchema)