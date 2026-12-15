const User = require('../models/employees')
const bcrypt = require('bcryptjs')

const registerUser = async (userData) => {

    const { fullName, email, password, role, managerId} = userData

    const normalizedEmail = email.toLowerCase().trim()

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        fullName,
        email,
        password: hashedPassword,
        role,
        managerId: role === "EMPLOYEE" ? managerId : null
    })

    return user
}

const loginUser = async (userData) => {

    const {email, password} = userData

    const user = await User.findOne({
        email: email.toLowerCase().trim()
    })

    if(!user){
        return null
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch){
        return null
    }

    if (!user.isActive) {
        return null;
    }

    return user
}

module.exports = { registerUser, loginUser };                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      