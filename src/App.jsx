import { BrowserRouter, Route, Router, Routes } from "react-router"
import Layout from "./Layout/Index"
import SignUp from "./pages/SignUp"
import LogIn from "./pages/LogIn"


function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/signup" element={<SignUp/>}/>
      <Route path="/login" element={<LogIn/>}/>
        <Route index element={<Layout/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
