// server.js
import express from "express";
import bodyParser from "body-parser";
import { getNextPage, getPageContent } from "./config/utils.js";

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Persistent session memory
const sessions = {};
app.use((req, res, next) => {
  console.log(`AT sent a ${req.method} request of URL ${req.url}`);
  next();
});
app.post("/mpesa-simulation", (req, res) => {
  const { sessionId, text } = req.body;
  const inputs = text ? text.split("*") : [];

  // Initialize session
  if (!sessions[sessionId]) {
    sessions[sessionId] = { currentPage: "landingPage", history: [], data: {} };
  }

  const session = sessions[sessionId];

  // If first request, show landing page
  if (text === "") {
    return res.send(`CON ${getPageContent("landingPage", session)}`);
  }

  const userInput = inputs.at(-1); // last user input
  let nextPage = getNextPage(session, userInput);

  // Handle deep flows (example: Send Money)
  if (session.currentPage === "sendMoney.toMpesa.step1") {
    session.data.phone = userInput;
    nextPage = "sendMoney.toMpesa.step2";
  } else if (session.currentPage === "sendMoney.toMpesa.step2") {
    session.data.amount = userInput;
    nextPage = "sendMoney.toMpesa.confirm";
  } else if (session.currentPage === "sendMoney.toMpesa.confirm") {
    if (userInput === "1") {
      nextPage = "sendMoney.toMpesa.success";
    } else {
      nextPage = "landingPage";
    }
  }

  // Update session state
  session.currentPage = nextPage;

  // Fetch content for the new page
  const content = getPageContent(nextPage, session);

  // Decide if the session ends or continues
  const isEnd = nextPage.endsWith("success") || nextPage === "errorPage";
  const prefix = isEnd ? "END" : "CON";

  return res.send(`${prefix} ${content}`);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`USSD server running on port ${PORT}`));
