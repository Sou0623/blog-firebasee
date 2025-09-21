import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export const Logout = ({ setIsAuth }) => {
  const navigate = useNavigate();
  const logout = () => {
    //ログアウト
    signOut(auth).then(() => {
      localStorage.clear();
      setIsAuth(false);
      navigate("/login");
    });
  };
  return (
    <div className="loginPage">
      <div className="loginContainer">
        <h3 className="loginText">ログアウト</h3>
        <button onClick={logout}>ログアウト</button>
      </div>
    </div>
  );
};
