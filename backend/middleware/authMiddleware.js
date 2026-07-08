const jwt = require('jsonwebtoken');
require('dotenv').config();

const SECRET_KEY = process.env.SECRET_KEY;

exports.verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization']

    if(!authHeader) {
        return res.status(401).json({ success: false, message: 'ไม่พบ Token'})
    }

    const token = authHeader.split(' ')[1]
    if (!token) {
        return res.status(401).json({ success: false, message: 'Token ไม่ถูกต้อง'})
    }
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err){
            return res.status(401).json({ success: false, message: 'token หมดอายุ'})
        }
        req.user = decoded;
        next();
    })
}

exports.authorize = (alloweRoles = []) => {
    return (req, res, next) => {
        if (!req.user || !alloweRoles.includes(req.user.role)){
            return res.status(401).json({ success: false, message: 'ไม่มีสิทธิ์เข้าใช้งาน '})
        }
        next();
    }
}