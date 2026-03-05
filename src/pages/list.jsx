import axios from "axios";
import { useState } from "react";

const List = () => {
  const [search, setSearch] = useState(null);
  const [list, setList] = useState("");

  const getMeals = async () => {
    const responce = await axios({
      method: "get",
      url: `https://www.themealdb.com/api/json/v1/1/search.php?f=${list}`,
    });
    console.log(responce);
    if (responce.status == 200) {
      setSearch(responce.data.meals);
    }
  };

  return (
    <div className="container-fluid">
      <h1 className="text-center pt-4 text-success ">Список блюд по первым буквам</h1>
      <div className="row mt-5">
        <div className="col-2"></div>
        <div className="col-6  ">
          <input
            type="text"
            placeholder="Введите название"
            value={list}
            onChange={(e) => setList(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="col-2">
          <button onClick={getMeals} className="btn btn-success form-control">Найти</button>
        </div>
      </div>

      <div>
        {search != null && (
          <div>
            {search.length > 0 && (
              <div className="row">
                {search.map((i) => (
                  <div className="col-3 card bg-success p-2 text-dark bg-opacity-50 ms-5 mt-5 ps-5 pt-3 pb-5 mb-5">
                    <img className="pb-3" src={i.strMealThumb} alt="" width="250" />
                    <p>
                      <strong>Категория:</strong> {i.strMeal}
                    </p>
                    <p>
                      <strong>Категория:</strong> {i.strCategory}
                    </p>
                    <p>
                      <strong>Кухня:</strong> {i.strArea}
                    </p>
                    <p>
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
  );
};
export default List;