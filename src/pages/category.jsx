import axios from "axios";
import { useState } from "react";

const Category = () => {
  const [search, setSearch] = useState(null);
  const [category, setCategory] = useState("");

  const getMeals = async () => {
    const responce = await axios({
      method: "get",
      url: `https://www.themealdb.com/api/json/v1/1/list.php?c=${category}`,
    });
    console.log(responce);
    if (responce.status == 200) {
      setSearch(responce.data.meals);
    }
  };

  return (
    <div className="container-fluid">
      <h1 className="text-center pt-4 text-warning">Список блюд по категориям</h1>
      <div className="row mt-5">
        <div className="col-2"></div>
        <div className="col-6  ">
          <input
            type="text"
            placeholder="Введите название"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="col-2">
          <button onClick={getMeals} className="btn btn-warning form-control">Найти</button>
        </div>
      </div>

      <div>
        {search != null && (
          <div>
            {search.length > 0 && (
              <div className="row">
                {search.map((i) => (
                  <div className="col-3 card bg-warning bg-gradient ms-5 mt-5 ps-5 pt-3 pb-5 mb-5">
                   
                    <p>
                      <strong>Category:</strong> {i.strCategory}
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
export default Category;
