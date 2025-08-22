import React, { useState } from "react";

function HabitForm({ addHabit }) {
  const [habitName, setHabitName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (habitName.trim() === "") return;
    addHabit(habitName);
    setHabitName("");
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex gap-2 mb-3"
    >
      <input
        type="text"
        value={habitName}
        onChange={(e) => setHabitName(e.target.value)}
        placeholder="Enter a new habit"
        className="form-control"
      />
      <button type="submit" className="btn btn-primary">
        Add
      </button>
    </form>
  );
}

export default HabitForm ;