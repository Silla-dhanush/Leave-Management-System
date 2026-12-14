const managerMiddleware = (req, res, next) => {
    if (req.user?.role?.toLowerCase() !== 'manager') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Managers only.'
        });
    }

    next();
};

module.exports = managerMiddleware;