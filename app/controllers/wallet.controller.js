const mongoose = require("mongoose");
const Wallet = require("../models/wallet.model");
const {
  validateCreateWallet,
  validateTransfer
} = require("../validations/wallet.validation");

/**
 * Create Wallet
 */
exports.createWallet = async (req, res) => {
  const error = validateCreateWallet(req.body);
  if (error) return res.status(400).json({ message: error });

  try {
    const wallet = await Wallet.create(req.body);
    res.status(201).json(wallet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get Balance
 */
exports.getBalance = async (req, res) => {
  try {
    const wallet = await Wallet.findById(req.params.id);
    if (!wallet)
      return res.status(404).json({ message: "Wallet not found" });

    res.json({ balance: wallet.balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Transfer Money (ATOMIC)
 */
exports.transferMoney = async (req, res) => {
  const { from_user_id, to_user_id, amount } = req.body;

  if (amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  try {
    // 1️⃣ Debit sender atomically (only if enough balance)
    const sender = await Wallet.findOneAndUpdate(
      {
        _id: from_user_id,
        balance: { $gte: amount } // CONDITION
      },
      {
        $inc: { balance: -amount }
      },
      { new: true }
    );

    if (!sender) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // 2️⃣ Credit receiver
    const receiver = await Wallet.findByIdAndUpdate(
      to_user_id,
      { $inc: { balance: amount } },
      { new: true }
    );

    // 3️⃣ Rollback if receiver not found
    if (!receiver) {
      await Wallet.findByIdAndUpdate(from_user_id, {
        $inc: { balance: amount }
      });

      return res.status(404).json({ message: "Receiver not found" });
    }

    res.json({ message: "Transfer successful" });

  } catch (err) {
    // Emergency rollback (very rare)
    await Wallet.findByIdAndUpdate(from_user_id, {
      $inc: { balance: amount }
    });

    res.status(500).json({ error: err.message });
  }
};