const express = require("express");
const walletRoutes = require("../app/routes/wallet.route");

const app = express();
app.use(express.json());

app.use("/api/wallet", walletRoutes);

module.exports = app;
