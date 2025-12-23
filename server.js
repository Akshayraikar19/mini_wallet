require("dotenv").config();

const app = require("./app/app");
const connectDB = require("./config/db");

connectDB();

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
