import React from "react";
import { View } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect, Circle, Path } from "react-native-svg";

const BrandLogo = ({ size = 44 }) => {
  const radius = size * 0.3;
  const strokeWidth = Math.max(2, size * 0.08);

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        overflow: "hidden",
      }}
    >
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="mezBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#2A8757" />
            <Stop offset="100%" stopColor="#023725" />
          </LinearGradient>
          <LinearGradient id="mezGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#B88C43" />
            <Stop offset="100%" stopColor="#F2DB9E" />
          </LinearGradient>
        </Defs>

        <Rect x="0" y="0" width="100" height="100" rx="26" fill="url(#mezBg)" />

        <Path
          d="M24 72 V33 L43 52 M76 72 V33 L57 52"
          stroke="url(#mezGold)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <Circle cx="50" cy="56" r="4.5" fill="url(#mezGold)" />
        <Path
          d="M35 64 H65 M40 64 V74 M60 64 V74"
          stroke="url(#mezGold)"
          strokeWidth={strokeWidth * 0.85}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>
    </View>
  );
};

export default BrandLogo;
