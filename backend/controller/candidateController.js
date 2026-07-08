const db = require('../config/db');

exports.getTasks = async (req, res) => {
    try {
        const [tasks] = await db.query('SELECT * FROM tasks')
        res.status(200).json({ success: true, data: tasks[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.getMysubmission = async (req, res) => {
    try {
        const [submission] = await db.query('SELECT * FROM submissions WHERE candidate_id = ?', [req.user.id]);
        if (submission.length === 0) {
            return res.status(401).json({ success: false, message: 'ยังไม่มีการส่งผลงาน' });
        }
        res.status(200).json({ success: true, data: submission[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด', error: error.message });
    }
}

exports.createSubmission = async (req, res) => {
    try {
        const [session] = await db.query("SELECT status FROM sessions WHERE id = 1");
        if (!session[0] || session[0].status !== 'active') {
            return res.status(403).json({ success: false, message: 'ระบบปิดรับงานแล้ว' });
        } 
        
        const [existing] = await db.query('SELECT id FROM submissions WHERE candidate_id = ?', [req.user.id]);
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'คุณได้ส่งผลงานไปแล้ว' });
        }

        const { frontend_url, backend_url } = req.body;
        await db.query(
            `INSERT INTO submissions (candidate_id, frontend_url, backend_url, status) VALUES (?, ?, ?, 'pending')`,
            [req.user.id, frontend_url, backend_url]
        );
        res.status(201).json({ success: true, message: 'ส่งข้อมูลสำเร็จ' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.updateSubmission = async (req, res) => {
    try {
        const [session] = await db.query('SELECT status FROM sessions WHERE id = 1')
        if (!session[0] || session[0].status !== 'active') {
            return res.status(403).json({ success: false, message: 'ระบบปิดรับงานแล้ว'})
        }
        
        const { frontend_url , backend_url } = req.body;
        await db.query(
            `UPDATE submissions SET frontend_url = ?, backend_url = ? WHERE candidate_id = ?`,
            [frontend_url, backend_url, req.user.id]
        )
        res.status(200).json({ success: true, message: 'อัปเดตข้อมูลสำเร็จ' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.getResult = async (req, res) => {
    try {
        const [result] = await db.query('SELECT status, score, is_passed FROM submissions WHERE candidate_id = ?', [req.user.id])

        if (result.length === 0 || result[0].status !== 'graded') {
            return res.status(401).json({ success: false, message: 'ยังไม่มีผลคะแนน หรือยังไม่ส่งผลงาน'})
        }
        res.status(200).json({ success: true, data: result[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}