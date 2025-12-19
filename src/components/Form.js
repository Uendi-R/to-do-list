import { useState } from "react";

export default function Form({ onAddItems }) {
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!description) return;

    const newItem = { description, done: false, id: Date.now() };

    onAddItems(newItem);

    setDescription("");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Shto ne liste: </h2>
      <input
        type="text"
        placeholder="Write..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      ></input>
      <button>Add</button>
    </form>
  );
}
