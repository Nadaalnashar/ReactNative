import React, { useState } from "react";
import { View, Modal, Text, TouchableOpacity } from "react-native";
import LoginScreen from "./screens/LoginScreen.js";
import TodoScreen from "./screens/TodoScreen.js";
import styles from "./styles/globalStyles.js";

export default function App() {
  const [user, setUser] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleLogin = (data) => {
    setUser(data);
    setShowModal(true);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0b1224" }}>
      {!user ? (
        <LoginScreen onSuccess={handleLogin} />
      ) : (
        <TodoScreen username={user.username} onLogout={() => setUser(null)} />
      )}

      {/* Modal */}
      <Modal transparent visible={showModal} animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>User Info</Text>
            <Text style={styles.modalItem}>Username: {user?.username}</Text>
            <Text style={styles.modalItem}>Email: {user?.email}</Text>
            <Text style={styles.modalItem}>Phone: {user?.phone}</Text>
            <Text style={styles.modalItem}>Password: {"•".repeat(8)}</Text>

            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.primaryBtnText}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}