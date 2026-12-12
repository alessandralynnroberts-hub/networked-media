const express = require("express");
const multer = require("multer");
const nedb = require("@seald-io/nedb");
const nunjucks = require("nunjucks");
const cookieParser = require("cookie-parser");
// new libraries
// instead of storing a user and raw password inside a database file, bcrypt encrypts the password
const bcrypt = require("bcrypt");
// allows us to save a session with express as our server application
const expressSession = require("express-session");
// allows us to store the session inside the file itself
// makes sure that we don't have to log in every time we go to a website
// if a user opens a new window KEEPS THEM LOGGED IN!!!
const nedbSession = require("nedb-promises-session-store");

const app = express();
const upload = multer({
  dest: "public/uploads",
});
const database = new nedb({
  filename: "database.db",
  autoload: true,
});
// adding user database

const userdb = new nedb({
  filename: "userdb.db",
  autoload: true,
});

nunjucks.configure("views", {
  autoescape: true,
  express: app,
  noCache: true,
});

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "njk");
app.use(cookieParser());

let calcTime = 0;

app.get("/", (req, res) => {
  let totalVisits = 1;

  // check if visited previously
  if (req.cookies.visits) {
    let convertToNumber = parseInt(req.cookies.visits);
    totalVisits = convertToNumber + 1;

    // in ms, how much time since the last visit?
    calcTime = Date.now() - req.cookies.timeOfLastVisit;
    console.log(calcTime);
  }

  // override any prev values, create if not made before
  res.cookie("visits", totalVisits, {
    expires: new Date(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000),
  });

  res.cookie("timeOfLastVisit", Date.now(), {
    expires: new Date(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000),
  });

  res.render("home.njk", { serverData: totalVisits });
});

// added rendering for the signup page

app.get("/signup", (req, res) => {
  res.render("signup.njk");
});

// signup POST request
app.post("/register", (req, res) => {
  // use bcrypt to encrypt password
  let encryptedPasswored = bcrypt.hashSync(req.body.pass, 10);

  let userToBeAdded = {
    username: req.body.username,
    password: encryptedPassword,
  };

  userdb.insert(userToBeAdded, (err, insertedUser) => {
    res.redirect("/login");
  });
});

app.get("/login", (req, res) => {
  res.render("login.njk");
});

app.get("/womb", (req, res) => {
    res.render("womb.njk");
});


app.get("/main", (req, res) => {
    res.render("main.njk");
});

app.post("/authenticate", (req, res) => {
  let searchedUser = {
    username: req.body.username,
  };

  userdb.findOne(searchedUser, (err, foundUser) => {
    if (foundUser == null || err) {
      res.redirect("/login?username=not-found");
    } else {
      let checkpassword = bcrypt.compareSync(req.body.pass, foundUser.password);
      if (checkPassword) {
        response.redirect("/");
      } else {
        res.redirect("/login?password=invalid");
        // if i want instead display a banner that says password is wrong instead of just a redirect thing
      }
    }
  });
});

app.listen(6010, () => {
  console.log(`http://localhost:6010`);
});

