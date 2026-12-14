import { uniqueSuffix } from "../utils/helpers";

export const newUser = () => ({
  role: "ESS",
  employeeName: "Amelia",
  status: "Enabled",
  username: `testuser_${uniqueSuffix()}`,
  password: "TestPass@123",
});
