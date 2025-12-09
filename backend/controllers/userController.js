export const getProfile = (req, res) => {
  res.json({ message: "User profile stub", user: req.user });
};

export const updateProfile = (_req, res) => {
  res.json({ message: "Update profile stub" });
};

export const getOrders = (_req, res) => {
  res.json({ message: "User orders stub" });
};

export const bookOrder = (_req, res) => {
  res.status(201).json({ message: "Book order stub" });
};

export const trackOrder = (_req, res) => {
  res.json({ message: "Track order stub" });
};

