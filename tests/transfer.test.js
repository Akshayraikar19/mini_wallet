require("dotenv").config();

const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app/app");
const Wallet = require("../app/models/wallet.model");
const connectDB = require("../config/db");

// increase timeout for DB operations
jest.setTimeout(15000);

let aliceId, bobId;

beforeAll(async () => {
  await connectDB();

  await Wallet.deleteMany({});

  // Create wallets with required fields
  const alice = await Wallet.create({ userName: "Alice", balance: 100 });
  const bob = await Wallet.create({ userName: "Bob", balance: 50 });

  aliceId = alice._id;
  bobId = bob._id;
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Wallet Transfer", () => {
  it("Alice sends 50 to Bob", async () => {
    const res = await request(app)
      .post("/api/wallet/transfer")
      .send({
        from_user_id: aliceId,
        to_user_id: bobId,
        amount: 50
      });

    expect(res.statusCode).toBe(200);

    const updatedAlice = await Wallet.findById(aliceId);
    const updatedBob = await Wallet.findById(bobId);

    expect(updatedAlice.balance).toBe(50);
    expect(updatedBob.balance).toBe(100);
  });
});
