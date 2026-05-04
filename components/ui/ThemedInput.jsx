import React from "react";
import { TextInput } from "react-native";
import { AppTheme } from "../../theme/colors";

const ThemedInput = ({ className = "", ...props }) => {
  const inputMinHeight = AppTheme?.controls?.inputHeight ?? 44;
  const inputFontSize = AppTheme?.typography?.body ?? 15;

  return (
    <TextInput
      style={{ minHeight: inputMinHeight, fontSize: inputFontSize }}
      className={`border border-[#E1EEE7] text-[#2A2A2A] rounded-xl px-3 bg-[#F4FAF7] ${className}`}
      placeholderTextColor="#8C8C8C"
      {...props}
    />
  );
};

export default ThemedInput;
