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

const protect = async (req, res, next) => {
    

    const token = req.cookies?.token || req.headers.authorization;

    if(!token && !req.headers.authorization){
        return res.status(401).json({
            message : "Not authorized"
        })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if(!decoded.jti){
        const revokedToken = await RevokedToken.exist()
        if(revokedToken){
            return res.status(401).json({
                message: "Token invalid"
            })
        }
    }

    next()
}

module.exports = {validateUser, protect};