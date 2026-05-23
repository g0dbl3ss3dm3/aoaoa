import { useEffect, useState } from "react";

function App() {
  const [experiments, setExperiments] = useState(() => {
    const saved = localStorage.getItem("experiments");

    if (saved) {
      return JSON.parse(saved);
    }

    return [
      { id: 1, name: "Опыт с нагревом воды", status: "План" },
      { id: 2, name: "Измерение температуры", status: "В процессе" },
      { id: 3, name: "Проверка давления", status: "Завершён" }
    ];
  });

  const [name, setName] = useState("");
  const [status, setStatus] = useState("План");
  const [filter, setFilter] = useState("Все");

  useEffect(() => {
    localStorage.setItem("experiments", JSON.stringify(experiments));
  }, [experiments]);

  function addExperiment() {
    if (name.trim() === "") {
      alert("Введите название эксперимента");
      return;
    }

    const newExperiment = {
      id: Date.now(),
      name: name,
      status: status
    };

    setExperiments([...experiments, newExperiment]);
    setName("");
    setStatus("План");
  }

  function deleteExperiment(id) {
    setExperiments(experiments.filter((experiment) => experiment.id !== id));
  }

  const visibleExperiments =
    filter === "Все"
      ? experiments
      : experiments.filter((experiment) => experiment.status === filter);

  const completedCount = experiments.filter(
    (experiment) => experiment.status === "Завершён"
  ).length;

  return (
    <div className="app">
      <h1>Учёт экспериментов</h1>

      <h2>Добавить эксперимент</h2>

      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Название эксперимента"
      />

      <select value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="План">План</option>
        <option value="В процессе">В процессе</option>
        <option value="Завершён">Завершён</option>
      </select>

      <button onClick={addExperiment}>Добавить</button>

      <h2>Фильтр по статусу</h2>

      <select value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="Все">Все</option>
        <option value="План">План</option>
        <option value="В процессе">В процессе</option>
        <option value="Завершён">Завершён</option>
      </select>

      <p>Количество завершённых экспериментов: {completedCount}</p>

      <h2>Список экспериментов</h2>

      {visibleExperiments.map((experiment) => (
        <div className="card" key={experiment.id}>
          <h3>{experiment.name}</h3>
          <p>Статус: {experiment.status}</p>

          <button onClick={() => deleteExperiment(experiment.id)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;