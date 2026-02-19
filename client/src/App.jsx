import { Route, Routes } from "react-router-dom"
import UserList from "./pages/UserList"
import Home from "./pages/Home"
import Register from "./pages/Register"

const App = () => {
  return (
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/list" element={<UserList/>}/>
    <Route path="/update/:id" element={<Register/>}/>
  </Routes>
  )
}

export default App

