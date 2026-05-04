import { View, Text, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "../../config/firebaseConfig";
import PrimaryButton from "../../components/ui/PrimaryButton";
import SurfaceCard from "../../components/ui/SurfaceCard";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { isOwnerEmail } from "../../utils/adminAccess";

export default function profile() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState(null);
  const isOwner = isOwnerEmail(userEmail);
  useEffect(() => {
    const fetchUserEmail = async () => {
      const email = await AsyncStorage.getItem("userEmail");
      setUserEmail(email);
    };

    fetchUserEmail();
  }, []);
  const handleLogout = async () => {
    try {
      await signOut(auth);
      await AsyncStorage.removeItem("userEmail");
      setUserEmail(null);

      Alert.alert("Logged out", "You have been logged out successfully.");
      router.push("/signin");
    } catch (error) {
      Alert.alert("Logged Error", "Error while logging out");
    }
  };
  const handleSignup = () => {
    router.push("/signup");
  };
  return (
    <SafeAreaView className="flex-1 bg-white px-4 pt-3">
      <Text className="text-[#03402F] text-3xl font-bold">Profile</Text>
      <Text className="text-[#6B8178] mt-1 mb-4">
        Manage your account and reservation preferences.
      </Text>
      {userEmail ? (
        <SurfaceCard className="w-full p-5">
          <View className="items-center">
            <View className="h-16 w-16 bg-[#EAF5EF] rounded-full items-center justify-center mb-3">
              <Ionicons name="person" size={28} color="#03402F" />
            </View>
            <Text className="text-[#2A2A2A] text-base mb-1">Signed in as</Text>
            <Text className="text-[#03402F] text-lg font-semibold mb-5">{userEmail}</Text>
          </View>
          <View className="flex-row justify-between mb-4">
            <View className="bg-[#F6FBF8] border border-[#E1EEE7] rounded-xl px-3 py-2 w-[48%]">
              <Text className="text-[#7A8F86] text-xs">Status</Text>
              <Text className="text-[#0F4D38] font-semibold mt-1">Active Member</Text>
            </View>
            <View className="bg-[#F6FBF8] border border-[#E1EEE7] rounded-xl px-3 py-2 w-[48%]">
              <Text className="text-[#7A8F86] text-xs">Preference</Text>
              <Text className="text-[#0F4D38] font-semibold mt-1">Table Booking</Text>
            </View>
          </View>
          {isOwner && (
            <PrimaryButton
              title="Manage Restaurants (Private)"
              onPress={() => router.push("/admin")}
              className="w-full mb-3"
            />
          )}
          <PrimaryButton title="Logout" onPress={handleLogout} className="w-full" />
        </SurfaceCard>
      ) : (
        <SurfaceCard className="w-full p-5 items-center mt-2">
          <Text className="text-[#2A2A2A] text-base mb-4 text-center">
            Create an account to manage your bookings and profile.
          </Text>
          <PrimaryButton title="Sign Up" onPress={handleSignup} className="w-40" />
        </SurfaceCard>
      )}
    </SafeAreaView>
  );
}