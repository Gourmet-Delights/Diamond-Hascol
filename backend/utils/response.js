export const ok = (res, data = {}, message = "ok") => res.json({ message, data });
export const created = (res, data = {}, message = "created") =>
  res.status(201).json({ message, data });
export const badRequest = (res, message = "bad request", errors = []) =>
  res.status(400).json({ message, errors });
export const unauthorized = (res, message = "unauthorized") =>
  res.status(401).json({ message });
export const forbidden = (res, message = "forbidden") => res.status(403).json({ message });

