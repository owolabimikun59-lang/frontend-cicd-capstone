import test from "node:test";
import assert from "node:assert/strict";
import { addTodo, toggleTodo, removeTodo, remainingCount } from "../src/todo.js";

test("addTodo adds a trimmed task with an incrementing id", () => {
  const first = addTodo([], "  Buy milk  ");
  const second = addTodo(first, "Walk dog");
  assert.deepEqual(first, [{ id: 1, text: "Buy milk", done: false }]);
  assert.equal(second[1].id, 2);
});

test("addTodo ignores empty or whitespace-only text", () => {
  assert.deepEqual(addTodo([], "   "), []);
});

test("toggleTodo flips only the chosen task", () => {
  const todos = [{ id: 1, text: "a", done: false }, { id: 2, text: "b", done: false }];
  const result = toggleTodo(todos, 2);
  assert.equal(result[0].done, false);
  assert.equal(result[1].done, true);
});

test("removeTodo deletes the chosen task", () => {
  const todos = [{ id: 1, text: "a", done: false }, { id: 2, text: "b", done: true }];
  assert.deepEqual(removeTodo(todos, 1), [{ id: 2, text: "b", done: true }]);
});

test("remainingCount counts only unfinished tasks", () => {
  const todos = [{ id: 1, text: "a", done: true }, { id: 2, text: "b", done: false }];
  assert.equal(remainingCount(todos), 1);
});

test("functions do not mutate the original list", () => {
  const todos = [{ id: 1, text: "a", done: false }];
  toggleTodo(todos, 1);
  addTodo(todos, "b");
  removeTodo(todos, 1);
  assert.deepEqual(todos, [{ id: 1, text: "a", done: false }]);
});
