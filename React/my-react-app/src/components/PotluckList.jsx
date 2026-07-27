import { useEffect, useState } from "react";
import { getPotlucks, deletePotluck } from "../services/potluckService";

function PotluckList({ user }) {
  const [potlucks, setPotlucks] = useState([]);

  useEffect(() => {
    getPotlucks(user.id).then(({ data }) => setPotlucks(data));
  }, []);

  async function remove(id) {
    await deletePotluck(id);
    setPotlucks(potlucks.filter((p) => p.id !== id));
  }

  return (
    <ul>
      {potlucks?.map((p) => (
        <li key={p.id}>
          {p.title} — {p.date}
          <button onClick={() => remove(p.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default PotluckList;
