import React from "react";
import { View, Text, Pressable } from "react-native";
import styles from "../styles/globalStyles.js";

export default function TodoItem({ item, onToggle, onDelete, onEdit }) {
  return (
    <View style={styles.todoRow}>
      <Pressable onPress={() => onToggle(item.id)} style={styles.check}>
        {item.completed && <Text style={{ color: "white" }}>✓</Text>}
      </Pressable>
      <Text
        style={[
          styles.todoText,
          item.completed && { textDecorationLine: "line-through", color: "#94a3b8" },
        ]}
      >
        {item.title}
      </Text>
      <Pressable onPress={() => onEdit(item)}>
        <Text style={{ color: "#60a5fa", marginHorizontal: 5 }}>Edit</Text>
      </Pressable>
      <Pressable onPress={() => onDelete(item.id)}>
        <Text style={{ color: "#ef4444" }}>Del</Text>
      </Pressable>
    </View>
  );
}
