export interface User {
  email: string;
  role: string;
  createdAt: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

const USERS_KEY = "intigly_users";
const AUTH_KEY = "intigly_auth";

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "123123";

export const authStore = {
  getUsers(): Record<string, { password: string; role: string; createdAt: number }> {
    try {
      const stored = localStorage.getItem(USERS_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Error reading users:", e);
    }
    return {
      [ADMIN_EMAIL]: {
        password: ADMIN_PASSWORD,
        role: "Admin",
        createdAt: Date.now(),
      },
    };
  },

  saveUsers(users: Record<string, { password: string; role: string; createdAt: number }>): void {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (e) {
      console.error("Error saving users:", e);
    }
  },

  register(email: string, password: string, role: string): { success: boolean; error?: string } {
    const users = this.getUsers();
    
    if (users[email]) {
      return { success: false, error: "Email already registered" };
    }

    if (!email.includes("@gmail.com")) {
      return { success: false, error: "Please use a valid Gmail address" };
    }

    if (password.length < 6) {
      return { success: false, error: "Password must be at least 6 characters" };
    }

    users[email] = {
      password,
      role,
      createdAt: Date.now(),
    };

    this.saveUsers(users);
    return { success: true };
  },

  login(email: string, password: string): { success: boolean; user?: User; error?: string } {
    const users = this.getUsers();
    const user = users[email];

    if (!user) {
      return { success: false, error: "Email not found" };
    }

    if (user.password !== password) {
      return { success: false, error: "Incorrect password" };
    }

    const authUser: User = {
      email,
      role: user.role,
      createdAt: user.createdAt,
    };

    this.setAuthState({ isAuthenticated: true, user: authUser });
    return { success: true, user: authUser };
  },

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
  },

  getAuthState(): AuthState {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Error reading auth state:", e);
    }
    return { isAuthenticated: false, user: null };
  },

  setAuthState(state: AuthState): void {
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Error saving auth state:", e);
    }
  },

  isAuthenticated(): boolean {
    return this.getAuthState().isAuthenticated;
  },

  getCurrentUser(): User | null {
    return this.getAuthState().user;
  },
};
