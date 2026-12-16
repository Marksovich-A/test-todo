import { useState } from "react";
import "./App.css";
import Cards from "./component/Cards";
import { useLocalStorage } from "./component/hooks/useLocalStorageHooks";
import Filter from "./component/Filter";

function App() {
  const [sarlavha, setSarlavha] = useState("");
  const [amal, setAmal] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const [task, setTask] = useLocalStorage("task", []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sarlavha.trim() === "") {
      setError("Sarlavha yozish majburiy");
      return;
    }
    const data = {
      title: sarlavha.trim(),
      description: amal.trim(),
      id: crypto.randomUUID(),
      completed: false,
    };
    setTask((prev) => [...prev, data]);
    setAmal("");
    setSarlavha("");
    setError("");
  };

  const filtredList = task.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = task.filter((t) => !t.completed).length;

  console.log(task);

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      <h2 className="font-bold text-center text-2xl">To Do List</h2>

      <div>
        <form onSubmit={handleSubmit} className="flex flex-col">
          <label className="flex flex-col">
            SARLAVHA:
            <input
              value={sarlavha}
              onChange={(e) => setSarlavha(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:border-blue-500"
              type="text"
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </label>

          <label className="flex flex-col">
            AMALLAR:
            <input
              value={amal}
              onChange={(e) => setAmal(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:border-blue-500  "
              type="text"
            />
          </label>

          <button
            type="submit"
            className="border border-green-500 py-1 bg-green-100 text-green-700 mt-3 rounded-md w-40 ml-auto"
          >
            Qo'shish
          </button>
        </form>

        <div className="flex justify-between items-center mt-4">
          <p>{activeCount} ta bajarilmagan</p>
          <Filter filter={filter} setFilter={setFilter} />
        </div>

        {filtredList.length === 0 ? (
          <p className="text-center text-gray-400 mt-8">Vazifalar yo'q</p>
        ) : (
          <Cards task={filtredList} setTask={setTask} />
        )}
      </div>
    </div>
  );
}

export default App;
