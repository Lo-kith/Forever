import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";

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

    const onSubmitHandler = async (event) => {
        event.preventDefault();

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // ✅ Your EmailJS IDs
        const SERVICE_ID = "service_0774nul";
        const TEMPLATE_ID = "template_gs3chin";
        const PUBLIC_KEY = "HiUkx_TARNLGazlyw";

        if (currentState === "Login") {
            const user = users.find((u) => u.email === formData.email);

            if (!user) {
                alert("You don't have an account. Please Sign Up.");
                setCurrentState("Sign Up");
            } else if (user.password !== formData.password) {
                alert("Invalid Password.");
            } else {
                const userId = user.email;

                if (user.email === "admin@example.com") {
                    localStorage.setItem("userRole", "admin");
                    localStorage.setItem("userId", userId);
                    alert("Admin Login Successful!");
                } else {
                    localStorage.setItem("userRole", "user");
                    localStorage.setItem("userId", userId);
                    alert("User Login Successful!");
                }

                // 🎉 Send login confirmation email
                const templateParams = {
                    to_email: user.email,
                    user_name: user.name || "User",
                    message: "You have successfully logged in to your account 🎉",
                };

                emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
                    .then(() => {
                        console.log("Login email sent!");
                    })
                    .catch((err) => {
                        console.error("Email send error:", err);
                    });

                setFormData({ name: "", email: "", password: "" });
                window.location.href = "/collections";
            }
        } else {
            // Sign Up case
            const userExists = users.some((u) => u.email === formData.email);

            if (userExists) {
                alert("User already exists. Please Login.");
                setCurrentState("Login");
            } else {
                users.push(formData);
                localStorage.setItem("users", JSON.stringify(users));
                alert("Account Created 🎉 Please Login now.");

                // 🎉 Send welcome email
                const templateParams = {
                    to_email: formData.email,
                    user_name: formData.name || "Friend",
                    message: "Welcome! Your account has been created successfully 🚀",
                };

                emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
                    .then(() => {
                        console.log("Welcome email sent!");
                    })
                    .catch((err) => {
                        console.error("Email send error:", err);
                    });

                setFormData({ name: "", email: "", password: "" });
                setCurrentState("Login");
            }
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
