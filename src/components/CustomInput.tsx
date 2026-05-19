import React, { useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import COLORS from "../constants/colors";

interface Props extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const CustomInput = ({
  label,
  error,
  leftIcon,
  rightIcon,
  ...props
}: Props) => {
  const [isFocused, setIsFocused] = useState(false);
  const borderColorAnim = useRef(new Animated.Value(0)).current;
  const labelScaleAnim = useRef(new Animated.Value(1)).current;

  const handleFocus = () => {
    setIsFocused(true);
    Animated.parallel([
      Animated.timing(borderColorAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.spring(labelScaleAnim, {
        toValue: 1.02,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleBlur = () => {
    setIsFocused(false);
    Animated.parallel([
      Animated.timing(borderColorAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.spring(labelScaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const borderColor = borderColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [
      error ? COLORS.danger : COLORS.border,
      error ? COLORS.danger : COLORS.accent,
    ],
  });

  const shadowOpacity = borderColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.15],
  });

  return (
    <View style={styles.container}>
      {label && (
        <Animated.View
          style={[
            styles.labelContainer,
            {
              transform: [{ scale: labelScaleAnim }],
            },
          ]}
        >
          <Text
            style={[
              styles.label,
              isFocused && styles.labelFocused,
              error && styles.labelError,
            ]}
          >
            {label}
          </Text>
        </Animated.View>
      )}

      <Animated.View
        style={[
          styles.inputContainer,
          {
            borderColor,
            shadowColor: COLORS.accent,
            shadowOpacity,
            shadowOffset: { width: 0, height: 2 },
            shadowRadius: 8,
          },
          error && styles.inputContainerError,
        ]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <TextInput
          placeholderTextColor={COLORS.inputPlaceholder}
          style={[
            styles.input,
            !!leftIcon && styles.inputWithLeftIcon,
            !!rightIcon && styles.inputWithRightIcon,
          ]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </Animated.View>

      {error && (
        <Animated.View
          style={[
            styles.errorContainer,
            {
              opacity: borderColorAnim,
            },
          ]}
        >
          <Text style={styles.errorText}>{error}</Text>
        </Animated.View>
      )}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  labelContainer: {
    marginBottom: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white,
    marginBottom: 4,
  },

  labelFocused: {
    color: COLORS.accent,
  },

  labelError: {
    color: COLORS.danger,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.glass,
    paddingHorizontal: 16,
  },

  inputContainerError: {
    borderColor: COLORS.danger,
  },

  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: COLORS.white,
    fontWeight: "500",
    backgroundColor: "transparent",
  },

  inputWithLeftIcon: {
    paddingLeft: 8,
  },

  inputWithRightIcon: {
    paddingRight: 8,
  },

  leftIcon: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 4,
  },

  rightIcon: {
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 4,
  },

  errorContainer: {
    marginTop: 6,
    paddingHorizontal: 4,
  },

  errorText: {
    fontSize: 12,
    color: COLORS.danger,
    fontWeight: "500",
  },
});
