const db = require('../config/db');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.SECRET_KEY;

exports.login = async (req, res) => {
    try {
        const { username , password } = req.body
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username])
        
        if (rows.length === 0) {
            return res.status(401).json({ success: false, message: 'ไม่พบผู้ใช้งาน'});
        }

        const user = rows[0];
        if (password !== user.password) {
            return res.status(401).json({ success: false, message: 'รหัสผ่านไม่ถูกต้อง'});
        }

        const token = jwt.sign(
            {id: user.id, role: user.role},
            SECRET_KEY,
            { expiresIn: '2d'}
        )
        
        res.status(200).json({
            success: true,
            message: 'เข้าสู่ระบบสำเร็จ',
            data: {
                token: token,
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role
                }
            }
        })

    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.logout = async (req, res) => {
    try {
        res.status(200).json({ success: true, message: 'ออกจากระบบสำเร็จ'})
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.getConfig = async (req, res) => {
    try {
        const [sessions] = await db.query('SELECT status, start_time, end_time FROM sessions WHERE id = 1')
        if (sessions.length === 0) {
            return res.status(401).json({ success: false, message: 'ไม่พบข้อมูลตั้งค่าข้อสอบ'})
        }
        res.status(200).json({ success: true, data: sessions[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}