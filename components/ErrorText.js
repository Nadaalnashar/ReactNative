import React from "react";
import { Text } from "react-native";

export default function ErrorText({ msg }) {
  return msg ? <Text style={{ color: "#ef4444", marginVertical: 4 }}>{msg}</Text> : null;
}
