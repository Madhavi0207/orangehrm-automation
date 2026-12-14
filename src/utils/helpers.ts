export const credentials = {
  valid: {
    username: process.env.ADMIN_USERNAME || "Admin",
    password: process.env.ADMIN_PASSWORD || "admin123",
  },
  invalid: {
    username: "InvalidUser",
    password: "WrongPass123",
  },
};
