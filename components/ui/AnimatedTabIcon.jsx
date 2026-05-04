import React, { useEffect, useRef } from "react";
import { Animated, Easing, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const AnimatedTabIcon = ({ focused, color, icon, label }) => {
  const scale = useRef(new Animated.Value(focused ? 1 : 0.94)).current;
  const translateY = useRef(new Animated.Value(focused ? -2 : 0)).current;
  const opacity = useRef(new Animated.Value(focused ? 1 : 0.72)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: focused ? 1 : 0.94,
        duration: 180,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: focused ? -2 : 0,
        duration: 180,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: focused ? 1 : 0.72,
        duration: 180,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  }, [focused, opacity, scale, translateY]);

  return (
    <Animated.View
      style={{
        opacity,
        transform: [{ scale }, { translateY }],
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          backgroundColor: focused ? "#EAF5EF" : "transparent",
          borderRadius: 14,
          paddingHorizontal: 12,
          paddingVertical: 4,
        }}
      >
        <Ionicons name={icon} size={22} color={color} />
      </View>
      <Text
        numberOfLines={1}
        style={{
          color,
          fontSize: 11,
          lineHeight: 13,
          fontWeight: focused ? "700" : "500",
          marginTop: 2,
          textAlign: "center",
          width: 56,
        }}
      >
        {label}
      </Text>
    </Animated.View>
  );
};

export default AnimatedTabIcon;
