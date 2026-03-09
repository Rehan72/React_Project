
import './App.css'
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Master from './router/Master';

function App() {
 const token = true
  return (
    <>
      
     <Router>
          <Routes>
            {/* {token ? (
              <Route path="/" element={<AuthPageLayout form={<LoginForm />} />} />
            ) : (
              <Route path="/" element={<AuthPageLayout form={<LoginSuccess />} />} />
            )} */}
            {/* <Route path="/signup" element={<AuthPageLayout form={<SignUpForm />} />} /> */}
            <Route path="/*" element={<Master />} />
          </Routes>
        </Router>
     
    </>
  )
}

export default App
