import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/httpService';

const Register = () => {

    const [userName,setUserName]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();
    const handleRegister=async(e)=>{
        e.preventDefault()
        const res = await api.post('/Auth/CreateUser',{userName,password})
        alert("Üye işlemi başarılı login sayfasına yönlendiriliyorsunuz..")
        navigate("/");
        return res;
    }

  return (
   <>
     <form onSubmit={handleRegister} style={{ width: "300px", margin: "0 auto" }}>
  <h1 style={{ textAlign: "center" }}>Üye Sayfası</h1>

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
 <a
  style={{
    position: "relative",
    top: "20px",
    color: "blue",
    textDecoration: "underline",
    cursor: "pointer",
  }}
  onClick={() => navigate('/')}
>
  Hesabın var mı? / Giriş Yap
</a>

   
   </>
  )
}

export default Register
