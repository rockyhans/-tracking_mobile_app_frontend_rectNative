import React from "react";
import { BaseToast, ErrorToast } from "react-native-toast-message";

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: "#00C853",
        backgroundColor: "#062b12",
        borderRadius: 14,
      }}
      text1Style={{
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
      }}
      text2Style={{
        color: "#ddd",
        fontSize: 14,
      }}
    />
  ),

  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{
        borderLeftColor: "#ff4444",
        backgroundColor: "#2b0606",
        borderRadius: 14,
      }}
      text1Style={{
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
      }}
      text2Style={{
        color: "#ddd",
        fontSize: 14,
      }}
    />
  ),

  info: (props: any) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: "#2196F3",
        backgroundColor: "#061a2b",
        borderRadius: 14,
      }}
      text1Style={{
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
      }}
      text2Style={{
        color: "#ddd",
        fontSize: 14,
      }}
    />
  ),
};

export default toastConfig;
