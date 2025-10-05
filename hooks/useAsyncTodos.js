import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function useAsyncTodos() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem("@todos").then((data) => {
      if (data) setTodos(JSON.parse(data));
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("@todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title) => {
    setTodos([{ id: Date.now().toString(), title, completed: false }, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const editTodo = (id, newTitle) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, title: newTitle } : t)));
  };

  return { todos, addTodo, toggleTodo, deleteTodo, editTodo };
}
