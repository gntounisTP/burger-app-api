require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 9100;

app.listen(PORT, () => {
  console.log(`Burger app API listening on port ${PORT}`);
});
