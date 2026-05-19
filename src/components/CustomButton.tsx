import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import COLORS from "../constants/colors";

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: "primary" | "secondary" | "outline" | "gradient";
  disabled?: boolean;
  style?: ViewStyle;
}

const CustomButton = ({
  title,
  onPress,
  loading = false,
  variant = "primary",
  disabled = false,
  style,
}: Props) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const getButtonStyle = () => {
    switch (variant) {
      case "secondary":
        return styles.secondaryButton;
      case "outline":
        return styles.outlineButton;
      case "gradient":
        return styles.gradientButton;
      default:
        return styles.primaryButton;
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case "outline":
        return styles.outlineText;
      default:
        return styles.text;
    }
  };

  const buttonContent = (
    <>
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" ? COLORS.primary : COLORS.white}
        />
      ) : (
        <Text style={[styles.text, getTextStyle()]}>{title}</Text>
      )}
    </>
  );

  if (variant === "gradient") {
    return (
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={loading || disabled}
        activeOpacity={0.9}
      >
        <Animated.View
          style={[
            styles.button,
            { transform: [{ scale: scaleAnim }] },
            (loading || disabled) && styles.disabled,
            style,
          ]}
        >
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            {buttonContent}
          </LinearGradient>
        </Animated.View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={loading || disabled}
      activeOpacity={0.9}
    >
      <Animated.View
        style={[
          styles.button,
          getButtonStyle(),
          { transform: [{ scale: scaleAnim }] },
          (loading || disabled) && styles.disabled,
          style,
        ]}
      >
        {buttonContent}
      </Animated.View>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  secondaryButton: {
    backgroundColor: COLORS.accentLight,
    paddingVertical: 16,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },

  outlineButton: {
    backgroundColor: "transparent",
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  gradientButton: {
    paddingVertical: 0,
  },

  gradient: {
    paddingVertical: 16,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  text: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },

  outlineText: {
    color: COLORS.primary,
  },

  disabled: {
    opacity: 0.5,
  },
});
