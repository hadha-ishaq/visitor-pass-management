import { createContext, useEffect, useReducer, useState } from "react";

export const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { user: action.payload };

    case "LOGOUT":
      return { user: null };

    default:
      return state;
  }
};

export const AuthContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initialLogin = async () => {
      const user = JSON.parse(localStorage.getItem("user"));

      if (user) {
        dispatch({ type: "LOGIN", payload: user });
      }
      setIsLoading(false);
    };
    initialLogin();
  }, []);

  console.log("Auth Context: ", state);
  return (
    <AuthContext.Provider value={{ ...state, dispatch, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
