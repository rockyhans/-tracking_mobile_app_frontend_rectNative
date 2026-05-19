import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import React, { useState } from "react";

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import CustomButton from "../../src/components/CustomButton";
import CustomInput from "../../src/components/CustomInput";

import COLORS from "../../src/constants/colors";

import { signupUser } from "../../src/services/authService";

import { showError, showSuccess } from "@/src/utils/toast";

const SignupScreen = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [secure, setSecure] = useState(true);

  const handleSignup = async () => {
    try {
      if (!name || !age || !email || !password) {
        return showError("Validation Error", "Please fill in all fields");
      }

      setLoading(true);

      await signupUser({
        name,
        email,
        password,
        age: Number(age),
      });

      showSuccess("Success", "Account created successfully");

      router.replace("/(auth)/login");
    } catch (error: any) {
      showError(
        "Signup Failed",
        error?.response?.data?.message || "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <LinearGradient
        colors={[COLORS.primaryDark, COLORS.primary, "#022c36"]}
        style={styles.container}
      >
        {/* Glow Effects */}
        <View style={styles.glowTop} />

        <View style={styles.glowBottom} />

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {/* Logo */}
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={[COLORS.accent, COLORS.accentDark]}
                style={styles.logo}
              >
                <Ionicons name="person-add" size={34} color={COLORS.white} />
              </LinearGradient>
            </View>

            {/* Card */}
            <View style={styles.card}>
              <CustomInput
                label="Full Name"
                placeholder="Enter your full name"
                value={name}
                onChangeText={setName}
              />

              <CustomInput
                label="Age"
                placeholder="Enter your age"
                keyboardType="numeric"
                value={age}
                onChangeText={setAge}
              />

              <CustomInput
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <CustomInput
                label="Password"
                placeholder="Create a password"
                secureTextEntry={secure}
                value={password}
                onChangeText={setPassword}
                rightIcon={
                  <TouchableOpacity onPress={() => setSecure(!secure)}>
                    <Ionicons
                      name={secure ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color={COLORS.textLight}
                    />
                  </TouchableOpacity>
                }
              />

              <CustomButton
                title="Create Account"
                onPress={handleSignup}
                loading={loading}
              />
            </View>

            {/* Footer */}
            <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
              <Text style={styles.footer}>
                Already have an account?
                <Text style={styles.signup}> Login</Text>
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  container: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  glowTop: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 999,
    backgroundColor: COLORS.accentGlow,
    top: -80,
    right: -60,
    opacity: 0.16,
  },

  glowBottom: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: COLORS.accentGlow,
    bottom: -60,
    left: -60,
    opacity: 0.12,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  logo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",

    shadowColor: COLORS.accentGlowStrong,

    shadowOffset: {
      width: 0,
      height: 0,
    },

    shadowOpacity: 0.5,
    shadowRadius: 16,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.03)",

    borderRadius: 28,

    padding: 24,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",

    shadowColor: COLORS.black,

    shadowOffset: {
      width: 0,
      height: 6,
    },

    shadowOpacity: 0.15,

    shadowRadius: 12,
  },

  footer: {
    marginTop: 30,
    textAlign: "center",
    color: COLORS.textMuted,
    fontSize: 15,
  },

  signup: {
    color: COLORS.accent,
    fontWeight: "700",
  },
});
