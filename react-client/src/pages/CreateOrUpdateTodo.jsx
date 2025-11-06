import React, { useState } from 'react'
import api from '../api/httpService'
import { useLocation, useNavigate } from 'react-router-dom';

const CreateOrUpdateTodo = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const todoToEdit = location.state?.todo;
  const [title, setTitle] = useState(todoToEdit?.title || "");
  const [isCompleted, setIsCompleted] = useState(todoToEdit?.isCompleted || false);


  const handleSubmit=async(e)=>{
    e.preventDefault();
    if(todoToEdit){
      await api.put(`Todo/UpdateTodo/${todoToEdit.id}`,{
    title,
  isCompleted})
  alert("TODO başarıyla güncellendi.")
  navigate('/todos');
  }else{
    await api.post("Todo/CreateTodo",
      {title,isCompleted})
      alert("TODO BAŞARIYLA EKLENDİ.")
      navigate("/todos");
    
  }

    }
   


  return (
    <>
     <div style={{ maxWidth: "500px", margin: "50px auto" }}>
      <h2>{todoToEdit ? "Todo Güncelle" : "Yeni Todo Oluştur"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Başlık:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ width: "100%", padding: "8px", margin: "5px 0" }}
          />
        </div>
        <div>
          <label>
            Tamamlandı:
            <input
              type="checkbox"
              checked={isCompleted}
              onChange={(e) => setIsCompleted(e.target.checked)}
              style={{ marginLeft: "10px" }}
            />
          </label>
        </div>
        <button  type="submit" style={{ padding: "10px 20px", marginTop: "10px" }}>
          {todoToEdit ? "Güncelle" : "Oluştur"}
        </button>
      </form>
    </div>
    
    </>
  )
}

export default CreateOrUpdateTodo
