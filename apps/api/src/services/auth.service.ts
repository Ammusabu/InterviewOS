import { User } from "../models/User.js";

type RegisterData = {
  name: string;
  email: string;
  password: string;
};

export async function registerUser(data: RegisterData) {
  const user = await User.create(data);

  return {
    message: "User registered successfully",
    user,
  };
}