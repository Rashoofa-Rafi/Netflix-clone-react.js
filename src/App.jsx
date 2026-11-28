import  Home from "./Pages/Home/Home"
import Auth from "./Pages/Auth/Auth"
import "./index.css"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "../src/components/ProtectedRoutes";



function App(){
  
  
  return(
    <BrowserRouter>
    <AuthProvider>
      <Routes>
         <Route path="/login" element={<Auth />} />
         <Route element={<ProtectedRoute />}>
         <Route path="/home" element={<Home />} />
      </Route>
          <Route path="/" element={<Navigate to="/home" replace />} />

      </Routes>
    </AuthProvider>
  </BrowserRouter>
  )
}
  

    


export default App
