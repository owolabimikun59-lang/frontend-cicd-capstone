export function addTodo(todos, text) {
  const clean = text.trim();
  if (!clean) return todos;
  const id = todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  return [...todos, { id, text: clean, done: false }];
}

export function toggleTodo(todos, id) {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTodo(todos, id) {
  return todos.filter((t) => t.id !== id);
}

export function remainingCount(todos) {
  return todos.filter((t) => !t.done).length;
}
