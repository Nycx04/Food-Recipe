import './App.css'
// import Ingridient from './Components/Ingridient.jsx';
// import Random from "./Components/Random.jsx";
// import Search from "./Components/Search.jsx";
// import Category from './Components/Category.jsx';
import Landing from "./Pages/Landing.jsx";
import {Routes, Route} from "react-router-dom";

function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Landing/>}></Route>
      </Routes>
    </>
  )
}

export default App
