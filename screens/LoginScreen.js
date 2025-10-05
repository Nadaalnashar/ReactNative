import React, { useState, useRef } from "react";
import { SafeAreaView, Text, TouchableOpacity, Pressable } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import loginSchema from "../validation/loginSchema.js";
import Input from "../components/Input.js";
import ErrorText from "../components/ErrorText.js";
import styles from "../styles/globalStyles.js";

export default function LoginScreen({ onSuccess }) {
  const [showPwd, setShowPwd] = useState(false);
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(loginSchema),
  });

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Login</Text>

      {/* Username */}
      <Controller
        name="username"
        control={control}
        render={({ field: { value, onChange } }) => (
          <>
            <Input placeholder="Username" value={value} onChange={onChange} />
            <ErrorText msg={errors.username?.message} />
          </>
        )}
      />

      {/* Password */}
      <Controller
        name="password"
        control={control}
        render={({ field: { value, onChange } }) => (
          <>
            <Input
              placeholder="Password"
              value={value}
              onChange={onChange}
              secureTextEntry={!showPwd}
            />
            <Pressable onPress={() => setShowPwd((p) => !p)}>
              <Text style={{ color: "#60a5fa" }}>
                {showPwd ? "Hide" : "Show"}
              </Text>
            </Pressable>
            <ErrorText msg={errors.password?.message} />
          </>
        )}
      />

      {/* Email */}
      <Controller
        name="email"
        control={control}
        render={({ field: { value, onChange } }) => (
          <>
            <Input placeholder="Email" value={value} onChange={onChange} />
            <ErrorText msg={errors.email?.message} />
          </>
        )}
      />

      {/* Phone */}
      <Controller
        name="phone"
        control={control}
        render={({ field: { value, onChange } }) => (
          <>
            <Input
              placeholder="Phone"
              value={value}
              onChange={onChange}
              keyboardType="number-pad"
            />
            <ErrorText msg={errors.phone?.message} />
          </>
        )}
      />

      <TouchableOpacity
        style={styles.primaryBtn}
        onPress={handleSubmit(onSuccess)}
      >
        <Text style={styles.primaryBtnText}>Submit</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
