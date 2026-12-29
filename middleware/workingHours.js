// Monday to Friday, from 9:00 to 17:00 (17:00 itself is closed)
function isOpen(date) {
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = date.getHours();
  return day >= 1 && day <= 5 && hour >= 9 && hour < 17;
}

// Custom middleware: checks the time of each request
function workingHours(req, res, next) {
  if (isOpen(new Date())) {
    return next(); // open: continue to the route
  }
  res.status(503).render("closed");
}

module.exports = workingHours;
module.exports.isOpen = isOpen;
