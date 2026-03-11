const express = require("express");
const path = require("path");
const app = express();
require("dotenv").config();

// hand-in_1 as '/' #1
app.use(express.static(path.join(__dirname, "../", "public")));

// dynamic route #2
app.get(["/whoareyou", "/whoareyou/:username"], (req, res) => {
  const username = req.params.username;

  let message = "";
  if (username) {
    message = `Nice to meet you ${username}!`;
    res.statusCode = 200;
  } else {
    message =
      "Please specify your name in the URL. E.g., .../whoareyou/PandaaFX";
    res.statusCode = 400;
  }

  res.send({
    message,
  });
});

const whoamiGET = (req, res) => {
  let message =
    "I'm Philip, 19 y/o and studying software engineering! I want to get my motorcycle license soon :).";

  const paramsGET = Object.entries(req.query);
  if (paramsGET.length >= 1) {
    message += " By the way, I love your request query string!!!";
  }

  res.status(200).send({
    message,
    queryString: paramsGET.length >= 1 ? req.query : null,
  });
};

const whoamiDELETE = (_, res) => {
  const message = "Why do you want to delete me :(? I will not allow that!";

  res.status(403).send({
    message,
  });
};

// static route with two request types #3
app.route("/whoami").get(whoamiGET).delete(whoamiDELETE);

// static route with a redirect to CODE #4
app.get("/code", (_, res) => {
  res.redirect(301, "https://code.berlin/");
});

const port = process.env.SERVER_PORT;
app.listen(port, () => {
  console.log(`Hand-in_2 server listening on port ${port}`);
});
