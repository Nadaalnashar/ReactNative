import React, { useState } from "react";
import { SafeAreaView, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import useAsyncTodos from "../hooks/useAsyncTodos.js";
import TodoItem from "../components/TodoItem.js";
import styles from "../styles/globalStyles.js";

export default function TodoScreen({ username, onLogout }) {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } = useAsyncTodos();
  const [text, setText] = useState("");
  const [edit, setEdit] = useState(null);

  const handleAdd = () => {
    if (!text.trim()) return;
    edit ? editTodo(edit.id, text) : addTodo(text);
    setText("");
    setEdit(null);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Welcome, {username}</Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Add task..."
        style={styles.input}
      />

      <TouchableOpacity style={styles.primaryBtn} onPress={handleAdd}>
        <Text style={styles.primaryBtnText}>{edit ? "Save" : "Add"}</Text>
      </TouchableOpacity>

      <FlatList
        data={todos}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={(t) => {
              setText(t.title);
              setEdit(t);
            }}
          />
        )}
      />

      <TouchableOpacity onPress={onLogout}>
        <Text style={{ color: "#ef4444", marginTop: 20 }}>Logout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
