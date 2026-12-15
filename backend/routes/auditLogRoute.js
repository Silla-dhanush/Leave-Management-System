const express = require('express');
const router = express.Router();

const { getAuditLogs } = require('../controllers/auditLogControllers');

router.get('/', getAuditLogs);

module.exports = router;