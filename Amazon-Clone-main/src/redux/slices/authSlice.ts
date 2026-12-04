import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User, AuthState, LoginForm, RegisterForm } from "../../types/auth";

// const initialState: AuthState = { // user

// isAuthenticated: !!localStorage.getItem("authUser")

const getUserFromStorage = (): User | null => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("authUser");
    if (stored) {
      try {
        return JSON.parse(stored) as User;
      } catch (e) {
        console.error("Invalid user JSON:", e);
      }
    }
  }
  return null;
};

// Start empty so the first client render matches the server HTML;
// the saved session is loaded right after mount (see hydrateAuth + Providers).
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  message: undefined,
};

// Create the authentication slice using Redux Toolkit // This manages all
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    hydrateAuth: (state) => {
      const stored = getUserFromStorage();
      state.user = stored;
      state.isAuthenticated = !!stored;
    },

    register: (state, action: PayloadAction<RegisterForm>) => {
      // Get existing users array from localStorage or initialize empty array
      const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");
      // Add the new user to the users array
      users.push(action.payload);
      // Save updated users array back to localStorage
      localStorage.setItem("users", JSON.stringify(users));
      // Note: We don't update state here - user must login after registration
    },

    login: (state, action: PayloadAction<LoginForm>) => {
      // Get all registered users from localStorage
      const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

      // Find user by matching email/mobile and password // emailOrMobile can match either the
      const user = users.find(
        (u) =>
          (u.name === action.payload.emailOrMobile ||
            u.mobile === action.payload.emailOrMobile) &&
          u.password === action.payload.password
      );

      // If user found and credentials match
      if (user) {
        // Update Redux state with user data
        state.user = user;
        state.isAuthenticated = true;
        state.message = "Login successful! 🎉";
        // Store user in localStorage for persistence across sessions
        localStorage.setItem("authUser", JSON.stringify(user));
      } else {
        // If credentials don't match, clear state and show error
        state.user = null;
        state.isAuthenticated = false;
        state.message = "Invalid username/mobile or password";
      }
    },

    // Clear message reducer - removes any displayed message Used to clear success/error
    clearMessage: (state) => {
      state.message = undefined;
    },

    // Logout reducer - clears user session and authentication state Removes user data from
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.message = "log out successfull ";
      // Remove user data from localStorage to complete logout
      localStorage.removeItem("authUser");
    },

    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },

    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      // Only proceed if user is currently logged in
      if (state.user) {
        // Merge existing user data with updates
        state.user = { ...state.user, ...action.payload };
        // Update the current user session in localStorage
        localStorage.setItem("authUser", JSON.stringify(state.user));

        // Also update the user in the main users array for future logins
        const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

        const updatedUsers = users.map((u) =>
          u.name === state.user!.name || u.mobile === state.user!.mobile
            ? state.user!
            : u
        );

        // Save the updated users array back to localStorage
        localStorage.setItem("users", JSON.stringify(updatedUsers));

        // Set success message for user feedback
        state.message = "Profile updated successfully ✅";
      }
    },
  },
});

export const {
  register,
  login,
  logout,
  updateProfile,
  clearMessage,
  setMessage,
  hydrateAuth,
} = authSlice.actions;

// Export the reducer to be used in the store configuration
export default authSlice.reducer;
