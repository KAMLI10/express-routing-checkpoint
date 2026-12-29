const express = require("express");
const path = require("path");
const workingHours = require("./middleware/workingHours");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the template engine, pages are in the views folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// The CSS is served first, so the "closed" page is styled too
app.use(express.static(path.join(__dirname, "public")));

// Every route below this line is only available during working hours
app.use(workingHours);

// Routes
app.get("/", (req, res) => res.render("home"));
app.get("/services", (req, res) => res.render("services"));
app.get("/contact", (req, res) => res.render("contact"));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
