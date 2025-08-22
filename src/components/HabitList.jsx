import React from "react";

 function HabitList({ habits, markCompleted, deleteHabit }) {
  return (
    <ul className="list-unstyled ">
      {habits.map((habit) => (
        <li
          key={habit.id}
          className="d-flex justify-content-between align-items-center border rounded p-2 mb-2 shadow-sm bg-warning"
        >
          <span className="fw-bold">
            {habit.name} —{" "}
            <span className="text-secondary">
              {habit.completedDays} days completed
            </span>
          </span>
          <div className="btn">
            <button
              className="btn btn-success btn-sm me-3"
              onClick={() => markCompleted(habit.id)}
            >
              complete
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteHabit(habit.id)}
            >
              cancel
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
export default HabitList ;