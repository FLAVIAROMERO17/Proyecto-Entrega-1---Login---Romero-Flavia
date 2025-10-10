// module.exports = function authorize(allowedRoles = ['user', 'admin']) {
//   if (typeof allowedRoles === 'string') allowedRoles = [allowedRoles];

//   return (req, res, next) => {
//     const user = req.user;
//     if (!user) return res.status(401).json({ error: 'No autenticado' });
//     if (allowedRoles.length && !allowedRoles.includes(user.role)) {
//       return res.status(403).json({ error: 'No autorizado' });
//     }
//     next();
//   };
// };


function authorize(...roles) {
  return (req, res, next) => {
    console.log(req.user);
    console.log(roles);
    if (!req.user)
      return res.status(401).json({ status: 'error', message: 'Usuario no autenticado' });

    if (!roles.includes(req.user.role))
      return res.status(403).json({ status: 'error', message: 'Acceso denegado' });

    next();
  };
}

module.exports = { authorize };