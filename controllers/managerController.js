const Employees = require('../models/employees');
const Leave = require('../models/leave.js');

// Get all pending leave requests
const getPendingLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find({
            status: 'Pending'
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: leaves.length,
            data: leaves
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateLeaveStatus = async (req, res) => {
    try {
        const { status, rejectionReason } = req.body;

        if (!['Approved', 'Rejected'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        if (status === 'Rejected' && !rejectionReason?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Rejection reason is required'
            });
        }

        const leave = await Leave.findOneAndUpdate(
            {
                _id: req.params.id,
                status: 'Pending'
            },
            {
                $set: { status: 'Processing' }
            },
            { new: true }
        );

        if (!leave) {
            return res.status(400).json({
                success: false,
                message: 'Leave not found or already processed'
            });
        }

        // Balance validation and deduction
        if (status === 'Approved') {
            const employee = await Employees.findOneAndUpdate(
                {
                    _id: leave.employeeId,
                    leaveBalance: { $gte: leave.totalDays }
                },
                {
                    $inc: { leaveBalance: -leave.totalDays }
                },
                { new: true }
            );

            if (!employee) {
                await Leave.findByIdAndUpdate(leave._id, {
                    $set: { status: 'Pending' }
                });

                return res.status(400).json({
                    success: false,
                    message: 'Insufficient leave balance'
                });
            }
        }

        // Update leave status only if still Pending
        const updatedLeave = await Leave.findOneAndUpdate(
            {
                _id: req.params.id,
                status: 'Processing'
            },
            {
                $set: {
                    status,
                    rejectionReason:
                        status === 'Rejected'
                            ? rejectionReason.trim()
                            : null
                }
            },
            { new: true }
        );

        // If another manager processed it concurrently,
        // restore the deducted balance.
        if (!updatedLeave) {
            if (status === 'Approved') {
                await Employees.findByIdAndUpdate(
                    leave.employeeId,
                    {
                        $inc: { leaveBalance: leave.totalDays }
                    }
                );
            }

            return res.status(400).json({
                success: false,
                message: 'Unable to process leave request'
            });
        }

        return res.status(200).json({
            success: true,
            message: `Leave ${status.toLowerCase()} successfully`,
            data: updatedLeave
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getPendingLeaves,
    updateLeaveStatus
};

