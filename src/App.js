import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom"; 
import "bootstrap/dist/css/bootstrap.min.css";
import Meal from './pages/meal';
import List from './pages/list';
import FullMeal from './pages/fullMeal';
import Category from './pages/category';
import Area from './pages/area';
import Ingredients from './pages/ingredients';
import Main from './pages/main';


function App() {
  return (
    <div >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Meal/>}></Route>
          <Route path="list" element={<List/>}></Route>
          <Route path="fullMeal" element={<FullMeal/>}></Route>
          <Route path="category" element={<Category/>}></Route>
          <Route path="area" element={<Area/>}></Route>
          <Route path="ingredient" element={<Ingredients/>}></Route>
          <Route path="main" element={<Main/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
