const User = require("../models/employees")

const register = async (req, res) => {
    
    try {

        const { fullName, email, password, role, managerId } = req.body

        if (!fullName || !email || !password || !role || !managerId) {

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

            const manager = User.findOne({
                _id: managerId,
                role: "MANAGER"
            })

            if (!manager) {
                return res.status(409).json({
                    message: "invalid manager Id"
                })
            }
        }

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

        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: "enter the details of an required fields"
            })
        }

        const notexistEmail = await User.findOne({
            email: email
        })

        if (!notexistEmail) {
            return res.status(409).json({
                message: "email doesn't exists needs to signUp"
            })
        }
    } catch (error) {

        return res.status(404).json({
            message: "Login is falied"
        })
    }
}

module.exports = {register, login}