const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const JWT_SECRET = process.env.JWT_SECRET || "super-secret";

const users = [
  {
    id: 1,
    username: "xm",
    passwordHash: bcrypt.hashSync("exercise", 10),
  },
];

const createAuthToken = (user) =>
  jwt.sign(
    {
      userId: user.id,
      username: user.username,
    },
    JWT_SECRET,
    {
      expiresIn: "10m",
    },
  );

const handleAuthTokenRequest = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: "username and password are required",
    });
  }

  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const validPassword = await bcrypt.compare(password, user.passwordHash);

  if (!validPassword) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const token = createAuthToken(user);

  return res.json({
    token,
    expiresIn: "10m",
  });
};

module.exports = {
  handleAuthTokenRequest,
};
