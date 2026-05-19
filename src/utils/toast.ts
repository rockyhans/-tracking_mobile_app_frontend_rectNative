import Toast from "react-native-toast-message";

export const showSuccess = (title: string, message?: string) => {
  Toast.show({
    type: "success",
    text1: String(title),
    text2: message ? String(message) : undefined,
  });
};

export const showError = (title: string, message?: string) => {
  Toast.show({
    type: "error",
    text1: String(title),
    text2: message ? String(message) : undefined,
  });
};

export const showInfo = (title: string, message?: string) => {
  Toast.show({
    type: "info",
    text1: String(title),
    text2: message ? String(message) : undefined,
  });
};
