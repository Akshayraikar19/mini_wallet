const express = require("express");
const router = express.Router();
const walletController = require("../controllers/wallet.controller");

router.post("/create", walletController.createWallet);
router.get("/:id/balance", walletController.getBalance);
router.post("/transfer", walletController.transferMoney);

module.exports = router;
