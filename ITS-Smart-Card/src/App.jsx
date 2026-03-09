import { Toaster } from "react-hot-toast";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import './App.css';
import AuthPageLayout from "./auth/AuthPageLayout";
import LoginForm from "./auth/LoginForm";
import SignUpForm from "./auth/SignUpForm";
import { ThemeProvider } from './context/Theme-Provider';
import ErrorBoundary from './ErrorBoundary';
import Master from './router/Master';

function App() {


 
  return (
  
   <ErrorBoundary>
   <ThemeProvider defaultTheme="light">
   <Toaster position="top-center" reverseOrder={false} />
     <Router>
       <Routes>
       <Route path="/" element={<AuthPageLayout form={<LoginForm />} />} />
            <Route path="/signup" element={<AuthPageLayout form={<SignUpForm />} />} />
         {/* Define your routes here */}
         <Route path="/*" element={<Master />} />
         {/* Add more routes as needed */}
       </Routes>
     </Router>
   </ThemeProvider>
 </ErrorBoundary>
  )
}

export default App
