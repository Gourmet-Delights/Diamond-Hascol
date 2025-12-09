export const getAssigned = (req, res) => {
  res.json({ message: "Assigned deliveries stub", user: req.user });
};

export const updateStatus = (_req, res) => {
  res.json({ message: "Update status stub" });
};

export const markPayment = (_req, res) => {
  res.json({ message: "Payment status stub" });
};

