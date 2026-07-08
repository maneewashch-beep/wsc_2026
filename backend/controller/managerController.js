const db = require('../config/db');

exports.getSummary = async (req, res) => {
    try {
        const [stats] = await db.query(`
            SELECT 
                COUNT (*) as total_candidates,
                COALESCE(AVG(score), 0) as average_score,
                COALESCE(MAX(score), 0) as highest_score,
                COALESCE(MIN(score), 0) as lowest_score
            FROM submissions WHERE status = 'graded'
        `)
        res.status(200).json({ success: true, data: stats[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.getRanking = async (req, res) => {
    try {
        const [ranking] = await db.query(`
            SELECT u.username, s.score
            FROM submissions s
            JOIN users u ON s.candidate_id = u.id
            WHERE s.status = 'graded'
            ORDER BY s.score DESC
        `)
        res.status(200).json({ success: true, data: ranking[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.getStatus = async (req,res) => {
    try {
        const [passCount] = await db.query("SELECT COUNT (*) as passed FROM submissions WHERE is_passed = 1 AND status='graded'")
        const [failCount] = await db.query("SELECT COUNT (*) as failed FROM submissions WHERE (is_passed = 0 OR is_passed IS NULL) AND status='graded'")

        res.status(200).json({
            success: true,
            data: {
                pass: passCount[0].passed,
                fail: failCount[0].failed
            }
        })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}

exports.getReport = async (req,res) => {
    try {
        const [report] = await db.query(`
            SELECT 
                u.id as candidate_id, u.username,
                s.frontend_url, s.backend_url,
                s.score, s.status, s.is_passed
            FROM users u
            LEFT JOIN submissions s ON u.id = s.candidate_id
            WHERE u.role = 'candidate'    
        `)
        res.status(200).json({ success: true, data: report[0] })
    } catch (error) {
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาด' , error: error.message })
    }
}