import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Notification from './components/Notification'
import AuthPage from '../src/auth/Auth'
import ForgotPassword from '../src/auth/ForgotPassword'
import { ThemeProvider } from './context/ThemeContext'
import Master from './router/Master'

function App() {
  return (
    <ThemeProvider>
     
          <BrowserRouter>
            <Routes>
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/signup" element={<AuthPage />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/" element={<AuthPage />} />
              <Route path="/*" element={<Master />} />
            </Routes>
          </BrowserRouter>
    
        <Notification />
     
    </ThemeProvider>
  )
}

export default App
