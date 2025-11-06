import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import TodoList from "./pages/TodoList";
import CreateOrUpdateTodo from './pages/createOrUpdatetodo';
import Register from './pages/Register';
function App() {
  return (
  <Router>
<Routes>
  <Route path='/todos' element={<TodoList></TodoList>}></Route>
  <Route path='/' element={<Login></Login>}></Route>
  <Route path='/CreateOrUpdateTodo' element={<CreateOrUpdateTodo></CreateOrUpdateTodo>}></Route>
  <Route path='/register' element={<Register></Register>}></Route>
</Routes>
  </Router>
  )
}

export default App
