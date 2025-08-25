import { useState } from "react";

const TaskList = () => {
  const initialTasks = [
    { id: 1, text: "Write the article", done: false },
    { id: 2, text: "Learn 2 hours theory of React", done: false },
    { id: 3, text: "Go to the gym", done: false },
  ];

  const [tasks, setTasks] = useState(initialTasks);

  function completeTask(id:number) {
    setTasks(arr =>
      arr.map(task =>
        task.id === id ? { ...task, done: true } : task
      )
    );
  }
  function resetTasks() {
  setTasks(initialTasks);
}
    return (
    <div className="block-task">
      <h1>My tasks</h1>
      <ul>
        {tasks.map(t => (
          <li key={t.id} className={!t.done?'task':'task-done'}>
           {t.id}{'. '} {t.text}{" "}
            {!t.done ? (
              <button className="btn-complete" onClick={() => completeTask(t.id)}>
                Complete
              </button>
            ) : (
              <span className="green-check">✔</span>
            )}
          </li>
        ))}
      </ul>
      <button className="btn-update" onClick={resetTasks}>update list</button>
    </div>
  );
};
export default TaskList;