const fs = require("fs");
const path = require("path");

const getIngredientsFromImages = () => {
  const imageDirectory = path.join(__dirname, "..", "img");

  if (!fs.existsSync(imageDirectory)) {
    return [];
  }

  const files = fs
    .readdirSync(imageDirectory)
    .filter((file) => file.toLowerCase().endsWith(".png"))
    .sort((a, b) => a.localeCompare(b));

  return files.map((file, index) => ({
    id: index + 1,
    name: path.basename(file, ".png"),
    src: file,
  }));
};

const handleIngredientsRequest = (req, res) => {
  return res.json(getIngredientsFromImages());
};

module.exports = {
  handleIngredientsRequest,
};
