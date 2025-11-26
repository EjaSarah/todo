import { createContext, useContext, useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch logged-in user
  const fetchUser = async () => {
    try {
      const res = await api.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // LOGIN
  const login = async (email, password) => {
    try {
      await api.post("/auth/login", { email, password });
      await fetchUser();
      navigate("/");
    } catch (err) {
      throw new Error(err.response?.data?.message || "Login failed");
    }
  };

  // REGISTER
  const register = async (firstName, surname, email, password) => {
    try {
      await api.post("/auth/register", {
        firstName,
        surname,
        email,
        password,
      });
      await fetchUser();
      navigate("/");
    } catch (err) {
      throw new Error(err.response?.data?.message || "Registration failed");
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await api.post("/auth/logout");
      setUser(null);
      navigate("/auth");
    } catch (err) {
      console.log("Logout error:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
