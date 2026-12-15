
const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({

    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    leaveType: {
        type: String,
        enum: ['Casual', 'Sick', 'Earned'],
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true
    },

    reason: {
        type: String,
        required: true,
        trim: true
    },

    totalDays: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ['Pending', 'processing', 'Approved', 'Rejected', 'Cancelled'],
        default: 'Pending'
    },

    rejectionReason: {
        type: String,
        default: null
    }

}, { timestamps: true });

module.exports = mongoose.model('Leave', leaveSchema);
