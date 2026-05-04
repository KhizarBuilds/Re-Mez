import { View, Text, TouchableOpacity } from "react-native";
import React from "react";

const GuestPickerComponent = ({ selectedNumber, setSelectedNumber }) => {
  const decrement = () => {
    if (selectedNumber > 1) setSelectedNumber(selectedNumber - 1);
  };
  const increment = () => {
    if (selectedNumber < 12) setSelectedNumber(selectedNumber + 1);
  };
  return (
    <View className="flex flex-row items-center rounded-xl text-base overflow-hidden border border-[#E1EEE7]">
      <TouchableOpacity onPress={decrement} className="rounded">
        <Text className="text-[#03402F] text-lg bg-[#F4FAF7] px-3 py-1 font-bold">
          -
        </Text>
      </TouchableOpacity>
      <Text className="px-3 text-[#03402F] bg-white text-lg font-semibold">
        {selectedNumber}
      </Text>
      <TouchableOpacity onPress={increment} className="rounded">
        <Text className="text-[#03402F] text-lg bg-[#F4FAF7] px-3 py-1 font-bold">
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default GuestPickerComponent;