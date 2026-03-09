import { Button } from "../src/components/ui/button"
import Dashboard from "./components/common/Dashboard"
import BrowsePage from "./components/common/BrowsePage"
import Layout from "./components/common/Layout"
import HomePage from "./components/common/HomePage"
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Master from "./components/router/Master"
import SignupPage from "./components/auth/SignupPage"
import LoginPage from "./components/auth/LoginPage"

function App() {
  return (
   //  <ErrorBoundary>
   // <ThemeProvider defaultTheme="light">
   // <Toaster position="top-center" reverseOrder={false} />
     <Router>
       <Routes>
       <Route path="/" element={<HomePage/>} />
          <Route path="/browse" element={<BrowsePage/>} />
           <Route path="/login" element={<LoginPage/>} /> 
            <Route path="/signup" element={<SignupPage/>} /> 
         {/* Define your routes here */}
         <Route path="/*" element={<Master />} />
         {/* Add more routes as needed */}
       </Routes>
     </Router>
   // {/* </ThemeProvider> */}
//  </ErrorBoundary>
  )
}

export default App