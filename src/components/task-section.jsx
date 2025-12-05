import { useState } from 'react';
import './task-section.css'

function TaskItem({ task, onToggle }) {
  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={onToggle}
      />
      <label className={task.completed ? 'completed' : ''}>
        {task.text}
      </label>
    </li>
  );
}

export default function TasksSection() {
  const [tasks, setTasks] = useState([
    { text: '2. Criar o HTML do Pomodoro App', completed: true },
    { text: 'Aplicar estilos CSS', completed: false },
    { text: 'Adicionar interatividade com Javascript', completed: false }
  ]);

  const [newTask, setNewTask] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [hideCompleted, setHideCompleted] = useState(false);

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  const confirmTask = () => {
    if (newTask.trim() === '') return;
    setTasks([...tasks, { text: newTask, completed: false }]);
    setNewTask('');
    setShowInput(false);
  };

  const visibleTasks = hideCompleted
    ? tasks.filter(t => !t.completed)
    : tasks;

  return (
    <div className="tasks">
      <div className="tasks__header">
        <h2>Tarefas</h2>

        <button
          className="btn-link"
          onClick={() => setHideCompleted(!hideCompleted)}
        >
          {hideCompleted ? 'Mostrar finalizadas' : 'Ocultar finalizadas'}
        </button>
      </div>

      <ul className="tasks__list tasks__list--card">

        {visibleTasks.map((task, index) => (
          <TaskItem
            key={index}
            task={task}
            onToggle={() => toggleTask(index)}
          />
        ))}

        {showInput && (
          <li className="task-item">
            <input
              type="text"
              className="new-task-input"
              value={newTask}
              autoFocus
              placeholder="Digite sua tarefa"
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && confirmTask()}
            />
          </li>
        )}
      </ul>

      <button
        className="btn-large btn-alt"
        onClick={() => {
          if (showInput) {
            setNewTask('');
            setShowInput(false);
          } else {
            setShowInput(true);
          }
        }}
      >
        {showInput ? 'Cancelar' : 'Nova Tarefa'}
      </button>
    </div>
  );
}
