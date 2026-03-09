// Simple AuthService for demonstration
class AuthService {
  static login(username: string, password: string): Promise<boolean> {
    // Replace with real API call
    return Promise.resolve(username === "admin" && password === "password");
  }

  static logout(): Promise<void> {
    return Promise.resolve();
  }
}

export default AuthService;
