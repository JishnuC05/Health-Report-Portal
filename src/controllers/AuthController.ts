import { AuthModel } from "../models/AuthModel";

export class AuthController {
  static useLoggedInUser() {
    return AuthModel.useLoggedInUser();
  }
}
