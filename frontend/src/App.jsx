import Home from "./pages/Home";
import { Provider } from 'react-redux'
import { store } from './app/store'

// navbar 
import Navbar from "./component/Navbar";

import { BrowserRouter, Routes, Route} from "react-router-dom";
import { Toaster } from "react-hot-toast";

// another component
import LogIn from "./pages/LogIn.jsx";
import SignIn from "./pages/SignIn.jsx"


function App() {

  return (
    <>
    <Provider store={store}>
      <BrowserRouter>
        <Navbar/>
        <Toaster position="top-right" />
        <Routes>
          <Route path={'/'} element={<Home/>} />
          <Route path={'/login'} element={<LogIn/>} />
          <Route path={'/signin'} element={<SignIn/>} />
        </Routes>
      </BrowserRouter>
    </Provider>
    </>
  )
}

export default App
