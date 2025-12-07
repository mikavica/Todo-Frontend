import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Todos from "./Todos";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/todos" element={<Todos />} />


    </Routes>
  );
}
