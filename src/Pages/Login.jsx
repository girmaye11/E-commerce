import React, { useState } from "react";

const Login = () => {
  const [formState, setFormState] = useState({
    name: "", // Added name for sign up
    email: "",
    password: "",
    isLogin: true, // State to toggle between Login and SignUp
    errorMessage: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formState.isLogin) {
      loginUser();
    } else {
      signUpUser();
    }
  };

  const loginUser = () => {
    if (!formState.email || !formState.password) {
      setFormState((prevState) => ({
        ...prevState,
        errorMessage: "Please enter both email and password.",
      }));
      return;
    }

    // Mock Login API Call
    console.log("Logging in with", formState.email, formState.password);
    // Reset error message after successful login
    setFormState((prevState) => ({ ...prevState, errorMessage: "" }));
  };

  const signUpUser = () => {
    if (!formState.name || !formState.email || !formState.password) {
      setFormState((prevState) => ({
        ...prevState,
        errorMessage: "Please enter all required fields.",
      }));
      return;
    }

    // Mock SignUp API Call
    console.log("Signing up with", formState.name, formState.email, formState.password);
    // Reset error message after successful signup
    setFormState((prevState) => ({ ...prevState, errorMessage: "" }));
  };

  const handleForgotPassword = () => {
    console.log("Redirect to forgot password page");
    // You could navigate to a separate page here
  };

  return (
    <div className="max-w-sm mx-auto p-6 border rounded-md shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">
        {formState.isLogin ? "Login" : "Sign Up"}
      </h2>

      {formState.errorMessage && (
        <p className="text-red-600 text-sm mb-4">{formState.errorMessage}</p>
      )}

      <form onSubmit={handleSubmit}>
        {/* Name field for Sign Up */}
        {!formState.isLogin && (
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md"
            />
          </div>
        )}

        {/* Email field */}
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formState.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md"
          />
        </div>

        {/* Password field */}
        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formState.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md mb-4 hover:bg-blue-700 transition duration-300"
        >
          {formState.isLogin ? "Login" : "Sign Up"}
        </button>

        <div className="flex justify-between text-sm">
          <button
            type="button"
            className="text-blue-500 hover:underline"
            onClick={() =>
              setFormState((prevState) => ({
                ...prevState,
                isLogin: !prevState.isLogin,
              }))
            }
          >
            {formState.isLogin ? "Create Account" : "Login Here"}
          </button>

          <button
            type="button"
            className="text-blue-500 hover:underline"
            onClick={handleForgotPassword}
          >
            Forgot Password?
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
