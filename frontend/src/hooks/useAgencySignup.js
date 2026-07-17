import React, { useState } from "react";

const useAgencySignup = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const signup = async (agencyName, email, password, confirmPassword) => {
    setError(null);
    setSuccess(false);

    if (password !== confirmPassword) {
      setError("Passwords did not match");
      return { isLoading, error };
    }

    try {
      setIsLoading(true);

      const resp = await fetch("/api/agencies", {
        method: "POST",
        body: JSON.stringify({ name: agencyName, email, password }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await resp.json();

      if (!resp.ok) {
        setIsLoading(false);
        setError(json.message);
      }

      if (resp.ok) {
        setIsLoading(false);
        setSuccess(true);
      }
    } catch (err) {
      setIsLoading(false);
      setError(err.message);
    }
  };

  return { isLoading, error, success, signup }; // returning states & fn
};

export default useAgencySignup;
