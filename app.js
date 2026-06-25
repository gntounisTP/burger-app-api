const express = require("express");
const path = require("path");
const cors = require("cors");
const { handleAuthTokenRequest } = require("./controllers/authController");
const { handleIngredientsRequest } = require("./controllers/ingredientsController");
const { authenticateToken } = require("./middleware/authenticateToken");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/img", express.static(path.join(__dirname, "img")));

app.post("/auth/token", handleAuthTokenRequest);
app.post("/login", handleAuthTokenRequest);
app.get("/ingredients", authenticateToken, handleIngredientsRequest);

module.exports = app;