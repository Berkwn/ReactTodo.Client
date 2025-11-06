import React, { useState } from "react";
import api from "../api/httpService";
import { useNavigate } from "react-router-dom";

function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
    const navigate=useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/Auth/Login", {
        userName,
        password,
      });

      localStorage.setItem("token", response.data.token);
      alert("Giriş başarılı!");
      navigate("/todos")
    } catch (error) {
      console.error("Giriş hatası:", error);
      alert("Kullanıcı adı veya şifre hatalı!");
    }
  };

  return (
  <>
  <form onSubmit={handleLogin} style={{ width: "300px", margin: "0 auto" }}>
  <h1 style={{ textAlign: "center" }}>Giriş Yap</h1>

  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
    <div>
      <label>Kullanıcı Adını giriniz:</label>
      <input
        type="text"
        placeholder="Kullanıcı Adı"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        style={{ width: "100%", padding: "5px", marginTop: "5px" }}
      />
    </div>

    <div>
      <label>Şifrenizi giriniz:</label>
      <input
        type="password"
        placeholder="Şifre"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: "5px", marginTop: "5px" }}
      />
    </div>

    <button
      type="submit"
      style={{
        position:"relative",
        left:"5px",
        marginTop: "15px",
        padding: "8px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      Giriş Yap
    </button>
  </div>
</form>
<a onClick={()=>navigate("/register")} style={{top:"5px",position:"relative"}} href="">Hesabın yok mu? /Üye ol</a>
</>
  );
}

export default Login;
