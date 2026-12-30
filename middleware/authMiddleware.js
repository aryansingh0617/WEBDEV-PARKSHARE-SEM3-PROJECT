function protect(req, res, next) {
  if (!req.session.user) return res.status(401).json({ message: 'Please log in to continue.' });
  req.user = req.session.user; next();
}
function allowRoles(...roles) { return (req, res, next) => roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'You do not have permission for this action.' }); }
module.exports = { protect, allowRoles };
