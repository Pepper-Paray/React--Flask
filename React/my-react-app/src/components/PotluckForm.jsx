import { useState } from "react";
import { createPotluck } from "../services/potluckService";

function PotluckForm({ user }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    await createPotluck(title, date, user.id);
    window.location.reload();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Potluck Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button>Create</button>
    </form>
  );
}

export default PotluckForm;
