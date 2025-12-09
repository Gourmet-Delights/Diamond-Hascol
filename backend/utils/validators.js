export const validateSignup = (payload) => {
  // Placeholder validation; replace with schema-based checks
  const required = ["name", "phone", "email", "password", "role"];
  const missing = required.filter((field) => !payload[field]);
  return { valid: missing.length === 0, missing };
};

export const validateOrder = (payload) => {
  const required = ["cylinderType", "quantity", "paymentMethod"];
  const missing = required.filter((field) => !payload[field]);
  return { valid: missing.length === 0, missing };
};

