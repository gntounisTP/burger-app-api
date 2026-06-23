const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();
const { handleAuthTokenRequest } = require("./controllers/authController");
const { handleIngredientsRequest } = require("./controllers/ingredientsController");
const { authenticateToken } = require("./middleware/authenticateToken");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/img", express.static(path.join(__dirname, "img")));

const JWT_SECRET = process.env.JWT_SECRET || "super-secret";
const PORT = process.env.PORT || 9100;

app.post("/auth/token", handleAuthTokenRequest);
app.post("/login", handleAuthTokenRequest);
app.get("/ingredients", authenticateToken, handleIngredientsRequest);

app.listen(PORT, () => {
  console.log(`Burger app API listening on port ${PORT}`);
});
