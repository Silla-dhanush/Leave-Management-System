const jwt = require('jsonwebtoken');

const validateUser = (req, res, next) => {

    const {email, password} = req.body

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(!email || !password){
        return res.status(400).json({
            message: "details required"
        })
    }

    if(!emailRegex.test(email)){
        return res.status(400).json({
            message: "invalid email format"
        })
    }

    if(password.length < 6){
        return res.status(400).json({
            message: "password must be atleast 6 characters"
        })
    }

    next();
}

const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(401).json({
            message: "Not Authorized"
        })
    }

    const token = authHeader.split(" ")[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    
}

module.exports = {validateUser, protect};