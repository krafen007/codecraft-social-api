const permitRoles = (...allowedRoles) => {
  try {
    return (req, res, next) => {
      const role = req.user.role;
      if (!allowedRoles.includes(role)) {
        return res.status(403).json({
          message: "Access denied: insufficient permissions",
        });
      }

      next();
    };
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error in permitRoles middleware",
      error: error.message,
    });
  }
};

export default permitRoles;
