
const Leave = require('../models/leave.js');
const Employees = require('../models/employees');

// Apply for leave
const applyLeave = async (req, res) => {
    try {
        const { leaveType, startDate, endDate, reason } = req.body;

        // Validate required fields
        if (!leaveType || !startDate || !endDate || !reason) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Validate leave type
        const validTypes = ['Casual', 'Sick', 'Earned'];

        if (!validTypes.includes(leaveType)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid leave type'
            });
        }

        // Parse date-only values in UTC
        const start = new Date(`${startDate}T00:00:00.000Z`);
        const end = new Date(`${endDate}T00:00:00.000Z`);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return res.status(400).json({
                success: false,
                message: 'Invalid date format'
            });
        }

        // Validate dates
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        if (start < today) {
            return res.status(400).json({
                success: false,
                message: 'Start date cannot be in the past'
            });
        }

        if (end < start) {
            return res.status(400).json({
                success: false,
                message: 'End date cannot be before start date'
            });
        }

        // Calculate total days (inclusive)
        const totalDays =
            Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;

        // Check overlapping leave requests
        const existingLeave = await Leave.findOne({
            employeeId: req.user.id,
            status: { $in: ['Pending', 'Approved'] },
            startDate: { $lte: end },
            endDate: { $gte: start }
        });

        if (existingLeave) {
            return res.status(409).json({
                success: false,
                message: 'You already have a leave request for these dates'
            });
        }

        // Create leave request
        const leave = await Leave.create({
            employeeId: req.user.id,
            leaveType,
            startDate: start,
            endDate: end,
            reason,
            totalDays
        });

        return res.status(201).json({
            success: true,
            message: 'Leave applied successfully',
            data: leave
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get employee's own leaves
const getMyLeaves = async (req, res) => {
    try {
        const employee = await Employees.findById(req.user.id)
            .select('-password');

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: 'Employee not found'
            });
        }

        const leaves = await Leave.find({
            employeeId: req.user.id
        }).sort({ createdAt: -1 });

        const pending = leaves.filter(
            leave => leave.status === 'Pending'
        ).length;

        const approved = leaves.filter(
            leave => leave.status === 'Approved'
        ).length;

        const rejected = leaves.filter(
            leave => leave.status === 'Rejected'
        ).length;

        return res.status(200).json({
            success: true,
            data: {
                employee: {
                    fullName: employee.fullName,
                    email: employee.email,
                    role: employee.role,
                    leaveBalance: employee.leaveBalance
                },
                statistics: {
                    total: leaves.length,
                    pending,
                    approved,
                    rejected
                },
                leaves
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get single leave
const getLeaveById = async (req, res) => {
    try {
        const leave = await Leave.findOne({
            _id: req.params.id,
            employeeId: req.user.id
        });

        if (!leave) {
            return res.status(404).json({
                success: false,
                message: 'Leave request not found'
            });
        }

        return res.status(200).json({
            success: true,
            data: leave
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Cancel pending leave
const cancelLeave = async (req, res) => {
    try {
        const leave = await Leave.findOne({
            _id: req.params.id,
            employeeId: req.user.id
        });

        if (!leave) {
            return res.status(404).json({
                success: false,
                message: 'Leave request not found'
            });
        }

        if (leave.status !== 'Pending') {
            return res.status(400).json({
                success: false,
                message: 'Only pending leaves can be cancelled'
            });
        }

        leave.status = 'Cancelled';

        await leave.save();

        return res.status(200).json({
            success: true,
            message: 'Leave cancelled successfully',
            data: leave
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    applyLeave,
    getMyLeaves,
    getLeaveById,
    cancelLeave
};
