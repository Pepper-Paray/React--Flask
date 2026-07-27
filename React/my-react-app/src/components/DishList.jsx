import { useEffect, useState } from "react";
import { getDishes, deleteDish } from "../services/dishService";

function DishList({ potluckId }) {
  const [dishes, setDishes] = useState([]);

  // Load dishes for this potluck
  useEffect(() => {
    async function load() {
      const { data, error } = await getDishes(potluckId);
      if (!error) setDishes(data);
    }
    load();
  }, [potluckId]);

  // Delete a dish
  async function handleDelete(id) {
    await deleteDish(id);
    setDishes(dishes.filter((d) => d.id !== id));
  }

  return (
    <div>
      <h3>Dishes</h3>
      <ul>
        {dishes?.map((dish) => (
          <li key={dish.id}>
            {dish.name} — {dish.owner}
            <button onClick={() => handleDelete(dish.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DishList;
