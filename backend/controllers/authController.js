export const signup = (req, res) => {
  // Placeholder: implement signup with validation + hashed password
  return res.status(201).json({ message: "Signup endpoint stub" });
};

export const login = (req, res) => {
  // Passport local strategy handles auth; respond with session user
  return res.json({ message: "Login endpoint stub", user: req.user });
};

export const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ message: "Logged out" });
  });
};

export const currentUser = (req, res) => {
  return res.json({ user: req.user || null });
};

