import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchUserInfo();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUserInfo = async () => {
    try {
      const response = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        const loggedInUser = data.user ?? data;
        if (!loggedInUser.id && loggedInUser._id) {
          loggedInUser.id = loggedInUser._id;
        }
        setUser(loggedInUser);
      } else {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      }
    } catch (error) {
      console.error('Error fetching user info:', error);
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // Helper: merge guest cart into user cart after login
  const mergeGuestCart = async (authToken) => {
    try {
      const raw = localStorage.getItem('guestCart');
      if (!raw) return;
      const guestItems = JSON.parse(raw);
      if (!guestItems || guestItems.length === 0) return;

      const res = await fetch('/api/cart/merge', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({ items: guestItems })
      });

      if (res.ok) {
        localStorage.removeItem('guestCart');
      } else {
        // Fallback: send each item individually
        for (const item of guestItems) {
          await fetch('/api/cart', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${authToken}`
            },
            body: JSON.stringify({
              productId: item.productId,
              size: item.size,
              quantity: item.quantity
            })
          });
        }
        localStorage.removeItem('guestCart');
      }
    } catch (err) {
      console.warn('Failed to merge guest cart:', err);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();

      if (data.success && data.token) {
        setToken(data.token);
        localStorage.setItem('token', data.token);

        const loggedInUser = data.user ?? data;
        if (loggedInUser && !loggedInUser.id && loggedInUser._id) {
          loggedInUser.id = loggedInUser._id;
        }
        setUser(loggedInUser);

        // Merge guest cart
        mergeGuestCart(data.token);

        return { success: true };
      } else {
        return { success: false, message: data.message ?? 'Login failed' };
      }
    } catch {
      return { success: false, message: 'Network error' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
