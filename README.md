# Mini Wallet Service

## Description
A simple internal wallet system where users can:
- Create an account with starting balance
- Check current balance
- Transfer money between users with atomic debit/credit

---

## Tech Stack
- Node.js (Express)
- MongoDB (Mongoose)
- Jest + Supertest for integration testing

---

## Setup Instructions

1. Clone the repository:
```bash
git clone (https://github.com/Akshayraikar19/mini_wallet)
cd mini-wallet/backend
Install dependencies:

npm install


Create .env file (copy from .env.example) and set your MongoDB URI:

PORT=4002
MONGO_URI=mongodb://127.0.0.1:27017/mini_wallet


Start the server:

npm start


Run tests:

npm test

API Endpoints
Create Wallet
POST /api/wallet/create
Body: { userName: String, balance: Number }

Get Balance
GET /api/wallet/:id

Transfer Money
POST /api/wallet/transfer
Body: { from_user_id: String, to_user_id: String, amount: Number }

Data Model
Wallet
Field	Type	Required
userName	String	Yes
balance	Number	Yes
createdAt	Date	Yes
updatedAt	Date	Yes


Testing

Integration test in tests/transfer.test.js ensures:

Alice sends 50 to Bob

Balances update correctly

Negative balances are prevented
