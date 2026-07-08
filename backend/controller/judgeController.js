const db = require('../config/db');

exports.getCandidates = async (req, res) => {
    try {
        const [candidates] = await db.query("SELECT id, username FROM users WHERE role ='candidate'")
        res.status(200).json({ success: true, data: candidates[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.getSubmissions = async (req, res) => {
    try {
        const [submissions] = await db.query(`
            SELECT s.*, u.username
            FROM submissions s
            JOIN users u ON s.candidate_id = u.id    
        `)
        res.status(200).json({ success: true, data: submissions[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.StartSessions = async (req, res) => {
    try {
        await db.query("UPDATE sessions SET status = 'active',start_time = NOW() WHERE id = 1")
        res.status(200).json({ success: true, message: 'เปิดระบบสำเร็จ'})
    } catch (error) { 
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.CloseSessions = async (req, res) => {
    try {
        await db.query("UPDATE sessions SET status = 'closed',end_time = NOW() WHERE id = 1")
        res.status(200).json({ success: true, message: 'ปิดระบบสำเร็จ' })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.recheckSubmission = async (req, res) => {
    try {
        const submissionId = req.params.id
        await db.query("UPDATE submissions SET status = 'pending' WHERE id = ?",[submissionId])
        res.status(200).json({ success: true, message: `ส่งงาน ID: ${submissionId} เข้าคิวตรวจแล้ว` })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.confirmCandidate = async (req, res) => {
    try {
        const candidateId = req.params.candidate_id
        const { score, is_passed } = req.body
        await db.query("UPDATE submissions SET status = 'graded', score = ?, is_passed = ? WHERE candidate_id = ?",[score, is_passed, candidateId])
        res.status(200).json({ success: true, message: `ยินยันคะแนนสอบของ: ${candidateId} เรียนร้อย` })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}