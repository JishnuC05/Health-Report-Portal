import { api } from "../../convex/_generated/api";
import { useQuery } from "convex/react";

export interface User {
  _id: string;
  email?: string;
  // Add other user properties as needed
}

export class AuthModel {
  static useLoggedInUser() {
    return useQuery(api.auth.loggedInUser);
  }
}
