import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [habits, setHabits] = useState([]);
  const [input, setInput] = useState("");

  // ✅ 初始化：从本地读取
  useEffect(() => {
    const saved = localStorage.getItem("habits");
    if (saved) {
      setHabits(JSON.parse(saved));
    } else {
      // 默认习惯（已去掉喝水）
      setHabits([
        { id: 1, name: "读书5分钟", count: 0 },
        { id: 2, name: "冥想5分钟", count: 0 },
      ]);
    }
  }, []);

  // ✅ 每次变化都保存
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // ➕ 点击 +1
  const handleClick = (id) => {
    setHabits(
      habits.map((h) =>
        h.id === id ? { ...h, count: h.count + 1 } : h
      )
    );
  };

  // ➕ 添加习惯
  const addHabit = () => {
    if (!input.trim()) return;

    const newHabit = {
      id: Date.now(),
      name: input,
      count: 0,
    };

    setHabits([...habits, newHabit]);
    setInput("");
  };

  // ❌ 删除习惯
  const deleteHabit = (id) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  return (
    <div className="container">
      <h2>🌿 今天也可以慢慢来</h2>

      {/* ➕ 添加习惯 */}
      <div className="add-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="添加一个新习惯..."
        />
        <button onClick={addHabit}>添加</button>
      </div>

      {/* 📋 习惯列表 */}
      <div className="list">
        {habits.map((habit) => (
          <div key={habit.id} className="card">
            <div
              className="card-main"
              onClick={() => handleClick(habit.id)}
            >
              <div className="name">{habit.name}</div>
              <div className="count">次数：{habit.count}</div>
            </div>

            <button
              className="delete"
              onClick={() => deleteHabit(habit.id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}