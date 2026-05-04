import { View, Text, FlatList, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  collection,
  getDocs,
  getFirestore,
  query,
  where,
} from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import PrimaryButton from "../../components/ui/PrimaryButton";
import SurfaceCard from "../../components/ui/SurfaceCard";
import Ionicons from "@expo/vector-icons/Ionicons";
const history = () => {
  const [userEmail, setUserEmail] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const db = getFirestore();

  useEffect(() => {
    const fetchUserEmail = async () => {
      const email = await AsyncStorage.getItem("userEmail");
      setUserEmail(email);
    };

    fetchUserEmail();
  }, []);
  const fetchBookings = async () => {
    if (userEmail) {
      try {
        const bookingCollection = collection(db, "bookings");
        const bookingQuery = query(
          bookingCollection,
          where("email", "==", userEmail)
        );
        const bookingSnapshot = await getDocs(bookingQuery);

        const bookingList = bookingSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBookings(bookingList);
        console.log("Data is here:", bookingList, bookingSnapshot);
      } catch (error) {
        console.log(error);

        Alert.alert("Error", "Could not fetch bookings");
      }
    }
    setLoading(false);
  };
  useEffect(() => {
    fetchBookings();
  }, [userEmail]);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-white">
        <Text className="text-[#03402F] font-semibold">Loading...</Text>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 pt-2 pb-3">
        <Text className="text-[#03402F] text-3xl font-bold">Your Reservations</Text>
        <Text className="text-[#6B8178] mt-1">
          Review your past and upcoming bookings.
        </Text>
      </View>
      {userEmail ? (
        <FlatList
          data={bookings}
          onRefresh={fetchBookings}
          refreshing={loading}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SurfaceCard className="mx-3 my-2 p-4">
              <View className="flex-row items-center justify-between pb-2 border-b border-[#EAF2EE]">
                <Text className="text-[#0E251C] font-semibold text-lg max-w-[75%]" numberOfLines={1}>
                  {item?.restaurant || "Restaurant"}
                </Text>
                <View className="bg-[#EEF8F2] px-2 py-1 rounded-full">
                  <Text className="text-[#0A6A4A] text-xs font-semibold">Booked</Text>
                </View>
              </View>
              <View className="pt-3">
                <Text className="text-[#2A2A2A] mb-1">
                  <Ionicons name="calendar-outline" size={14} color="#45705F" />{" "}
                  <Text className="font-medium">Date:</Text> {item.date}
                </Text>
                <Text className="text-[#2A2A2A] mb-1">
                  <Ionicons name="time-outline" size={14} color="#45705F" />{" "}
                  <Text className="font-medium">Slot:</Text> {item.slot}
                </Text>
                <Text className="text-[#2A2A2A]">
                  <Ionicons name="people-outline" size={14} color="#45705F" />{" "}
                  <Text className="font-medium">Guests:</Text> {item.guests}
                </Text>
              </View>
            </SurfaceCard>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <View className="mt-16 items-center px-6">
              <Text className="text-[#6C6C6C] text-base text-center">
                No bookings yet. Reserve a table and your history will appear here.
              </Text>
            </View>
          }
        />
      ) : (
        <View className="flex-1 justify-center items-center px-6">
          <Text className="text-[#2A2A2A] mb-4 text-center">
            Please sign in to view your booking history
          </Text>
          <PrimaryButton title="Sign In" onPress={() => router.push("/signin")} className="mt-4 w-40" />
        </View>
      )}
    </SafeAreaView>
  );
};

export default history;