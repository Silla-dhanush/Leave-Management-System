const jwt = require('jsonwebtoken');
const cookie = require('cookie-parser')
const createAuditLog = require('../services/auditLogService');

const User = require("../models/employees")
const mongoose = require('mongoose')
const authService = require('../services/userServices')

const sendTokenCookie = (res, token) => {
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV == 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000
    })
}

const register = async (req, res) => {

    try {

        const { fullName, email, password, role, managerId } = req.body

        if (!fullName || !email || !password || !role) {

            return res.status(400).json({
                message: "fiels are required"
            })
        }

        if (!["EMPLOYEE", "MANAGER"].includes(role)) {
            return res.status(400).json({
                message: "role is invalid"
            })
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        })

        if (existingUser) {
            return res.status(409).json({
                message: "email already existing"
            })
        }

        if (role == "EMPLOYEE") {

            if (!managerId) {
                return res.status(409).json({
                    message: "valid managerId is required"
                })
            }

            if (!mongoose.Types.ObjectId.isValid(managerId)) {
                return res.status(400).json({
                    message: "Invalid manager ID format"
                });
            }

            const manager = await User.findOne({
                _id: managerId,
                role: "MANAGER",
                isActive: true
            })

            if (!manager) {
                return res.status(409).json({
                    message: "invalid manager Id"
                })
            }
        }

        const newUser = await authService.registerUser(req.body);

        await newUser.save();

        await createAuditLog(
            newUser._id,
            'USER_REGISTERED',
            'Employee',
            newUser._id,
            'Employee registered successfully'
        );

        return res.status(200).json({
            message: "user register succesfully"
        })
    } catch (error) {

        return res.status(404).json({
            message: "Registration failed",
            error: error.message
        })
    }
}


const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Enter all required fields"
            });
        }

        const user = await authService.loginUser({ email, password });

        if (!user) {
            return res.status(403).json({
                message: "Account is inactive"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN
            }
        );

        console.log("Token generated:", !!token);
        console.log("JWT secret loaded:", !!process.env.JWT_SECRET);
        console.log("JWT expiry:", process.env.JWT_EXPIRES_IN);

        sendTokenCookie(res, token);

        await createAuditLog(
            user._id,
            'USER_LOGIN',
            'Employee',
            user._id,
            'Employee logged in successfully'
        );

        return res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};

module.exports = { register, login };