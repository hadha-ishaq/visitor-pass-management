import React, { useState } from "react";
import { LoginForm } from "../components";

const Login = () => {
  const [loginType, setLoginType] = useState("user");
  return (
    <>
      <LoginForm />
    </>
  );
};

export default Login;
