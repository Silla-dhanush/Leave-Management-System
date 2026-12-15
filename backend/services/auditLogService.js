const AuditLog = require('../models/auditLogs');

const createAuditLog = async (userId, action, entity, entityId, details) => {

    await AuditLog.create({
        userId,
        action,
        entity,
        entityId,
        details
    });

};

module.exports = createAuditLog;