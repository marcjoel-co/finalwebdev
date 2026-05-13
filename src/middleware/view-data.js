export function attachViewData(req, res, next) {
  res.locals.user = req.session.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.query = req.query || {};
  res.locals.originalUrl = req.originalUrl;
  next();
}
