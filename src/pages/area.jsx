import axios from "axios";
import { useState } from "react";

const Area = () => {
  const [search, setSearch] = useState(null);
  const [area, setArea] = useState("");

  const getMeals = async () => {
    const responce = await axios({
      method: "get",
      url: `https://www.themealdb.com/api/json/v1/1/list.php?a=${area}`,
    });
    console.log(responce);
    if (responce.status == 200) {
      setSearch(responce.data.meals);
    }
  };

  return (
    <div className="container-fluid">
      <h1 className="text-center pt-4 text-success ">Блюда по странам</h1>
      <div className="row mt-5">
        <div className="col-2"></div>
        <div className="col-6  ">
          <input
            type="text"
            placeholder="Введите название"
            value={area}
            onChange={(e) => setArea(e.target.value)}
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
                  
                  
                    <p>
                      <strong>Country:</strong> {i.strArea}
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
export default Area;