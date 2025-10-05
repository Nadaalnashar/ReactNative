import React from "react";
import { TextInput } from "react-native";
import styles from "../styles/globalStyles.js";

export default function Input({ placeholder, value, onChange, secureTextEntry, keyboardType }) {
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChange}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      placeholderTextColor="#94a3b8"
      style={styles.input}
    />
  );
}
