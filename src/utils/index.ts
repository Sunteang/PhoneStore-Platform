import { User } from "../context/AuthContext"; 

export function validateUser(data: any): User | null {
  if (
    data &&
    typeof data.id === "string" &&
    typeof data.name === "string" &&
    typeof data.email === "string" &&
    (data.role === "user" || data.role === "admin")
  ) {
    return data;
  }
  return null;
}
