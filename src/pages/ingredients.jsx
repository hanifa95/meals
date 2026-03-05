import axios from "axios";
import { useState } from "react";

const Ingredients = () => {
  const [search, setSearch] = useState(null);
  const [ingredient, setIngredient] = useState("");

  const getMeals = async () => {
    const responce = await axios({
      method: "get",
      url: `https://www.themealdb.com/api/json/v1/1/list.php?i=${ingredient}`,
    });
    console.log(responce);
    if (responce.status == 200) {
      setSearch(responce.data.meals);
    }
  };

  return (
    <div className="container-fluid">
      <h1 className="text-center pt-4 text-primary">Ингредиенты блюд</h1>
      <div className="row mt-5">
        <div className="col-2"></div>
        <div className="col-6  ">
          <input
            type="text"
            placeholder="Введите название"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="col-2">
          <button onClick={getMeals} className="btn btn-primary form-control">
            Найти
          </button>
        </div>
      </div>

      <div>
        {search != null && (
          <div>
            {search.length > 0 && (
              <div className="row">
                {search.map((i) => (
                  <div className="col-3 card bg-primary bg-gradient ms-5 mt-5 ps-5 pt-3 pb-5 mb-5">
                    <img className="pb-3" src={i.strThumb} alt="" width="250" />
                    <p>
                      <strong>Категория:</strong> {i.idIngredient}
                    </p>
                    <p>
                      <strong>Категория:</strong> {i.strIngredient}
                    </p>
                    <p>
                      <strong>Кухня:</strong> {i.strDescription}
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
export default Ingredients;
