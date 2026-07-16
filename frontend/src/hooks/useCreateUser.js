import React, { useState } from "react";
import useAuthContext from "./useAuthContext";

const useCreateUser = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const { user } = useAuthContext();

  const createUser = async (name, email, password, confirmPassword, role) => {
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    if (password === confirmPassword) {
      try {
        const res = await fetch("/api/users", {
          method: "POST",
          body: JSON.stringify({ name, email, password, role }),
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer: ${user.token}`,
          },
        });

        const json = await res.json();
        if (json.success) {
          setIsLoading(false);
          setSuccess(true);
        } else {
          setIsLoading(false);
          setError(json.errors || json.message);
        }
      } catch (err) {
        setIsLoading(false);
        setError(err.message);
      }
    } else {
      setIsLoading(false);
      setError("Password did not matched");
    }
  };

  return { isLoading, error, success, createUser };
};

export default useCreateUser;
