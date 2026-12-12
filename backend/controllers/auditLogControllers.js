const AuditLog = require('../models/auditLogs');

const getAuditLogs = async (req, res) => {
    try {
        const logs = await AuditLog.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: logs
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { getAuditLogs };