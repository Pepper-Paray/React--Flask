import { useState } from "react";
import { addDish } from "../services/dishService";

function DishForm({ potluckId }) {
  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    // Add dish to Supabase
    await addDish(potluckId, name, owner);

    // Clear inputs
    setName("");
    setOwner("");

    // Refresh dish list
    window.location.reload();
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
      <h3>Add a Dish</h3>

      <input
        type="text"
        placeholder="Dish Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Who is bringing it?"
        value={owner}
        onChange={(e) => setOwner(e.target.value)}
      />

      <button type="submit">Add Dish</button>
    </form>
  );
}

export default DishForm;
