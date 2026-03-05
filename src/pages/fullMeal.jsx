import axios from "axios";
import { useState } from "react";


const FullMeal = () =>{
  const [search, setSearch] = useState(null);
  const [meal, setMeal] = useState("");

  const getMeals = async () => {
    const responce = await axios({
      method: "get",
      url: `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal}`,
    });
    console.log(responce);
    if (responce.status == 200) {
      setSearch(responce.data.meals);
    }
  };

  return(
    <div className="container-fluid">
    <h1 className="text-center pt-4 text-danger ">Полная информация блюд по ID</h1>
    <div className="row mt-5">
      <div className="col-2"></div>
      <div className="col-6  ">
        <input
          type="text"
          placeholder="Введите название"
          value={meal}
          onChange={(e) => setMeal(e.target.value)}
          className="form-control"
        />
      </div>
      <div className="col-2">
        <button onClick={getMeals} className="btn btn-danger form-control">Найти</button>
      </div>
    </div>

    <div>
      {search != null && (
        <div>
          {search.length > 0 && (
            <div className="row">
              {search.map((i) => (
          
                <div className="col-8 card bg-danger bg-gradient ms-5 mt-5 ps-5 pt-3 pb-5 mb-5 ">
                  <img className="pb-5 pt-5 ms-5" src={i.strMealThumb} alt="" width="700" height="500" />
                  <p className="ps-5">
                    <strong>Категория:</strong> {i.strMeal}
                  </p>
                  <p className="ps-5">
                    <strong>Категория:</strong> {i.strCategory}
                  </p>
                  <p>
                    <strong className="ps-5">Кухня:</strong> {i.strArea}
                  </p>
                  <p className="ps-5">
                    <strong>Инструкции:</strong> {i.strInstructions}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  </div>
  )
}
export default FullMeal;