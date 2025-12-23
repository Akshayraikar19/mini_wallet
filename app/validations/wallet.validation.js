exports.validateCreateWallet = ({ userName, balance }) => {
  if (!userName || balance === undefined) {
    return "userName and balance are required";
  }
  if (balance < 0) {
    return "Balance cannot be negative";
  }
  return null;
};

exports.validateTransfer = ({ from_user_id, to_user_id, amount }) => {
  if (!from_user_id || !to_user_id || amount === undefined) {
    return "All fields are required";
  }
  if (amount <= 0) {
    return "Amount must be greater than zero";
  }
  return null;
};
