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
    try {
        const authHeader = req.headers.authorization;

        const token = req.cookies?.token ||
            (authHeader && authHeader.startsWith('Bearer ')
                ? authHeader.split(' ')[1]
                : null);

        if (!token) {
            return res.status(401).json({
                message: "Not authorized"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};


module.exports = {validateUser, protect};