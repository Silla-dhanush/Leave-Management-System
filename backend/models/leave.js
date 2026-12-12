const mongoose = require('mongoose')

const leaveSchema = new mongoose.Schema(
    {
        status: {
            type: String,
            enum: ['PENDING', 'APPROVED', 'REJECTED'],
            default: 'PENDING'
        }
    }
)

module.exports = leaveSchema