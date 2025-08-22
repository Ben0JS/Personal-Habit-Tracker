import React, { useState, useEffect, useRef } from "react";
import HabitList from "./components/HabitList";
import HabitChart from "./components/HabitChart";
import HabitForm from "./components/HabitForm";
import "bootstrap/dist/css/bootstrap.min.css";

 function App() {
  const [habits, setHabits] = useState([]);
  const isFirstLoad = useRef(true);
  
  // Track if it's first render

  // Load habits from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("habits");
      if (stored) {
        setHabits(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error reading habits from localStorage:", error);
    }
  }, []);

  // Save habits to localStorage when habits change, skipping first render
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return; 
      // skip saving on first render
    }
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // Add new habit
  const addHabit = (name) => {
    if (!name.trim()) return;
    setHabits([...habits, { id: Date.now(), name, completedDays: 0 }]);
  };

  // Mark habit as completed
  const markCompleted = (id) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? { ...habit, completedDays: habit.completedDays + 1 }
          : habit
      )
    );
  };

  // Delete habit
  const deleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        backgroundColor: "#8fc7ffff",
        padding: "20px",
      }}
    >
      <div
        className="card p-4 shadow-lg border-0 w-100 bg-light overflow-x-hidden"
        style={{
          maxWidth: "800px",
        }}
      >
        <h1 className="text-center mb-4 text-dark fw-bold">
          Habit Tracker
        </h1>

        <HabitForm addHabit={addHabit} />
        <HabitList
          habits={habits}
          markCompleted={markCompleted}
          deleteHabit={deleteHabit}
        />

        <div className="mt-5">
          <HabitChart habits={habits} />
        </div>
      </div>
    </div>
  );
}
export default App ;
