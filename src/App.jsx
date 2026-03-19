import {BrowserRouter, Routes, Route} from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/Register";
import Interview from "./pages/Interview";
import Dashboard from "./pages/Dashboard";
import ProtectedRoutes from "./components/ProtectedRoutes";
import History from "./pages/History";
import InterviewDetail from "./pages/InterviewDetail"

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/dashboard" element={<ProtectedRoutes><Dashboard/></ProtectedRoutes>}/>
      <Route path="/interview" element={<ProtectedRoutes><Interview/></ProtectedRoutes>}/>
      <Route path="/history" element={<History/>}/>
      <Route path="/interview/:id" element={<InterviewDetail/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
