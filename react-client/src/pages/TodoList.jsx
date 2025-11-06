import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../api/httpService";
import "../../src/pages/css/Todolist.css"

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  const userInfo = async () => {
    const res = await api.get("Auth/GetUserInfo");
    setUserName(res.data.userName);
  };

  const getAllTodo = async () => {
    const res = await api.get("Todo/GetTodos");
    setTodos(res.data);
  };

  useEffect(() => {
    getAllTodo();
    userInfo();
  }, []);

  return (
   
    <div className="todo-container">
      <div> <button style={{"textAlign":"end"}} onClick={()=>navigate("/")} className="edit-btn">Çıkış yap</button></div>
      
      <h1 className="todo-title">Kullanıcı: {userName}</h1>
    
      <div className="todo-list">
        {todos.map((item) => (
          <div key={item.id} className="todo-card">
            <h3 className="todo-card-title">{item.title}</h3>
            <p className="todo-card-status">
              Durum:{" "}
              <span
                className={
                  item.isCompleted ? "status-completed" : "status-pending"
                }
              >
                {item.isCompleted ? "Tamamlandı" : "Devam Ediyor"}
              </span>
            </p>
            <div className="todo-actions">
              <button
                className="edit-btn"
                onClick={() =>
                  navigate("/createOrUpdatetodo", { state: { todo: item } })
                }
              >
                Düzenle
              </button>
              <button
                className="delete-btn"
                onClick={() =>
                  Swal.fire("Silme işlemi", "Henüz eklenmedi", "info")
                }
              >
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
