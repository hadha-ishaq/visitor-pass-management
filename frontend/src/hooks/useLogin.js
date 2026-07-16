import React, { useState } from "react";
import useAuthContext from "./useAuthContext";

const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const { dispatch } = useAuthContext();

  const login = async (email, password) => {
    setError(null);
    setSuccess(false);
    setIsLoading(true);
    try {
      const response = await fetch("/api/users/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await response.json();
      if (!response.ok) {
        setIsLoading(false);
        setError(json.message || json.errors.join(", "));
      } else {
        dispatch({ type: "LOGIN", payload: json.data });
        localStorage.setItem("user", JSON.stringify(json.data));
        setIsLoading(false);
        setSuccess(true);
      }
    } catch (err) {
      setIsLoading(false);
      setError(err.message);
    }
  };

  return { login, isLoading, error, success };
};

export default useLogin;
