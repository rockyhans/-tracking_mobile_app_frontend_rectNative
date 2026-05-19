import AsyncStorage from "@react-native-async-storage/async-storage";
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

import { showError, showSuccess } from "@/src/utils/toast";
import { Ionicons } from "@expo/vector-icons";
import CustomButton from "../../src/components/CustomButton";
import CustomInput from "../../src/components/CustomInput";
import COLORS from "../../src/constants/colors";
import { signinUser } from "../../src/services/authService";

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [secure, setSecure] = useState(true);
  const handleLogin = async () => {
    try {
      if (!email || !password) {
        return showError("Validation Error", "Please fill in all fields");
      }

      setLoading(true);

      const response = await signinUser({
        email,
        password,
      });

      await AsyncStorage.setItem("token", String(response.token));

      showSuccess("Success", "Login successful");
      router.replace("/(main)/home");
    } catch (error: any) {
      showError("Login Failed", "Invalid email or password");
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
                <Ionicons name="sparkles" size={34} color={COLORS.white} />
              </LinearGradient>
              <View style={styles.logoName}>
                <Text>gggg</Text>
              </View>
            </View>

            {/* Card */}
            <View style={styles.card}>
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
                placeholder="Enter your password"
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

              <TouchableOpacity style={styles.forgot}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>

              <CustomButton
                title="Login"
                onPress={handleLogin}
                loading={loading}
              />
            </View>

            {/* Footer */}
            <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
              <Text style={styles.footer}>
                Don't have an account?
                <Text style={styles.signup}> Signup</Text>
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </>
  );
};

export default LoginScreen;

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
    display: "flex",
    alignItems: "center",
    marginBottom: 30,
    alignContent: "center",
    backgroundColor: "red",
    justifyContent: "space-between",
  },

  logoName: {
    backgroundColor: "green",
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
    elevation: 10,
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

  forgot: {
    alignSelf: "flex-end",
    marginBottom: 24,
    marginTop: -6,
  },

  forgotText: {
    color: COLORS.accent,
    fontWeight: "600",
    fontSize: 14,
  },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
  },

  dividerText: {
    marginHorizontal: 14,
    color: COLORS.textMuted,
    fontWeight: "600",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
  },

  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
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
