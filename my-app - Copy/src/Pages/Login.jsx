import React, { useState, useEffect } from "react";

const Login = () => {
  const [currentState, setCurrentState] = useState("Login");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  // Reset form when component mounts
  useEffect(() => {
    setFormData({ name: "", email: "", password: "" });
    setCurrentState("Login");
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();

    if (currentState === "Login") {
      if (formData.email === "admin@example.com" && formData.password === "admin123") {
        localStorage.setItem("userRole", "admin");
        alert("Admin Login Successful! 🎉");
      } else {
        localStorage.setItem("userRole", "user");
        alert("User Login Successful! 😊");
      }

      // Reset the form after login
      setFormData({ name: "", email: "", password: "" });
      setCurrentState("Login");

      // Redirect to collections
      window.location.href = "/collections";
    } else {
      alert("Account Created 🎉");
      setFormData({ name: "", email: "", password: "" });
      setCurrentState("Login");
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      {currentState !== "Login" && (
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-800"
          placeholder="Name"
          required
        />
      )}

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="Email"
        required
      />

      <input
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        className="w-full px-3 py-2 border border-gray-800"
        placeholder="Password"
        required
      />

      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p>Forgot your password?</p>
        {currentState === "Login" ? (
          <p onClick={() => setCurrentState("Sign Up")} className="cursor-pointer">
            Create Account
          </p>
        ) : (
          <p onClick={() => setCurrentState("Login")} className="cursor-pointer">
            Login Here
          </p>
        )}
      </div>

      <button className="bg-black text-white font-light px-8 py-2 mt-4">
        {currentState === "Login" ? "Sign in" : "Sign Up"}
      </button>
    </form>
  );
};

export default Login;
