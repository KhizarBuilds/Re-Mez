import React, { useEffect, useMemo, useState } from "react";
import { View, Text, FlatList, Alert, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { collection, doc, getDocs, query, updateDoc } from "firebase/firestore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { db } from "../../config/firebaseConfig";
import SurfaceCard from "../../components/ui/SurfaceCard";
import PrimaryButton from "../../components/ui/PrimaryButton";
import { isOwnerEmail, OWNER_EMAILS_NOTE } from "../../utils/adminAccess";
import ThemedInput from "../../components/ui/ThemedInput";
import { EXPERIENCE_CATEGORIES } from "../../utils/restaurantMeta";

export default function AdminPanel() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [savingId, setSavingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    address: "",
    image: "",
    category: EXPERIENCE_CATEGORIES[0],
    tablesRemaining: "2",
  });

  const isOwner = useMemo(() => isOwnerEmail(userEmail), [userEmail]);

  const getRestaurants = async () => {
    try {
      const q = query(collection(db, "restaurants"));
      const res = await getDocs(q);
      const data = [];
      res.forEach((doc) => data.push({ id: doc.id, ...doc.data() }));
      setRestaurants(data);
    } catch (error) {
      console.log("Admin fetch failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const boot = async () => {
      const email = await AsyncStorage.getItem("userEmail");
      setUserEmail(email);
    };
    boot();
  }, []);

  useEffect(() => {
    if (isOwner) {
      getRestaurants();
    } else {
      setLoading(false);
    }
  }, [isOwner]);

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditForm({
      name: item?.name || "",
      address: item?.address || "",
      image: item?.image || "",
      category: EXPERIENCE_CATEGORIES.includes(item?.category)
        ? item.category
        : EXPERIENCE_CATEGORIES[0],
      tablesRemaining: String(item?.tablesRemaining ?? 2),
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({
      name: "",
      address: "",
      image: "",
      category: EXPERIENCE_CATEGORIES[0],
      tablesRemaining: "2",
    });
  };

  const saveChanges = async (id) => {
    const trimmedName = editForm.name.trim();
    const trimmedAddress = editForm.address.trim();
    const trimmedImage = editForm.image.trim();
    const parsedTables = Number(editForm.tablesRemaining);

    if (!trimmedName || !trimmedAddress || !trimmedImage) {
      Alert.alert("Missing fields", "Name, address, and image are required.");
      return;
    }

    if (!Number.isFinite(parsedTables) || parsedTables < 1) {
      Alert.alert("Invalid tables", "tablesRemaining must be a positive number.");
      return;
    }

    if (!EXPERIENCE_CATEGORIES.includes(editForm.category)) {
      Alert.alert("Invalid category", "Select one of the available categories.");
      return;
    }

    try {
      setSavingId(id);
      await updateDoc(doc(db, "restaurants", id), {
        name: trimmedName,
        address: trimmedAddress,
        image: trimmedImage,
        category: editForm.category,
        tablesRemaining: Math.floor(parsedTables),
      });

      setRestaurants((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                name: trimmedName,
                address: trimmedAddress,
                image: trimmedImage,
                category: editForm.category,
                tablesRemaining: Math.floor(parsedTables),
              }
            : item
        )
      );
      setEditingId(null);
      Alert.alert("Saved", "Restaurant details updated.");
    } catch (error) {
      console.log("Save restaurant failed:", error);
      Alert.alert("Save failed", "Could not update this restaurant.");
    } finally {
      setSavingId(null);
    }
  };

  if (!isOwner) {
    return (
      <SafeAreaView className="flex-1 bg-white px-4 pt-4">
        <SurfaceCard className="p-5">
          <Text className="text-[#8B1D1D] text-lg font-semibold">Access denied</Text>
          <Text className="text-[#5A6A63] mt-2">
            This page is private and only accessible to the owner account.
          </Text>
          <Text className="text-[#7D8F87] mt-2 text-xs">{OWNER_EMAILS_NOTE}</Text>
          <PrimaryButton
            title="Back to Profile"
            onPress={() => router.replace("/(tabs)/profile")}
            className="mt-4"
          />
        </SurfaceCard>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white px-4 pt-4">
      <Text className="text-[#03402F] text-3xl font-bold">Owner Admin</Text>
      <Text className="text-[#6B8178] mt-1 mb-4">
        Private panel to verify categories, tables, and listing data.
      </Text>

      {loading ? (
        <Text className="text-[#03402F]">Loading restaurants...</Text>
      ) : (
        <FlatList
          data={restaurants}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 24 }}
          renderItem={({ item }) => (
            <SurfaceCard className="p-4 mb-3">
              {editingId === item.id ? (
                <View>
                  <Text className="text-[#0E251C] text-lg font-semibold mb-2">
                    Edit Restaurant
                  </Text>
                  <ThemedInput
                    value={editForm.name}
                    onChangeText={(value) =>
                      setEditForm((prev) => ({ ...prev, name: value }))
                    }
                    placeholder="Restaurant name"
                    className="mb-2"
                  />
                  <ThemedInput
                    value={editForm.address}
                    onChangeText={(value) =>
                      setEditForm((prev) => ({ ...prev, address: value }))
                    }
                    placeholder="Address"
                    className="mb-2"
                  />
                  <ThemedInput
                    value={editForm.image}
                    onChangeText={(value) =>
                      setEditForm((prev) => ({ ...prev, image: value }))
                    }
                    placeholder="Image URL"
                    autoCapitalize="none"
                    className="mb-2"
                  />
                  <ThemedInput
                    value={editForm.tablesRemaining}
                    onChangeText={(value) =>
                      setEditForm((prev) => ({ ...prev, tablesRemaining: value }))
                    }
                    placeholder="Tables remaining"
                    keyboardType="numeric"
                    className="mb-2"
                  />

                  <Text className="text-[#466A5C] text-xs mb-2">Category</Text>
                  <View className="flex-row mb-3">
                    {EXPERIENCE_CATEGORIES.map((category) => {
                      const active = editForm.category === category;
                      return (
                        <TouchableOpacity
                          key={category}
                          className={`mr-2 px-3 py-2 rounded-full border ${
                            active
                              ? "bg-[#03402F] border-[#03402F]"
                              : "bg-white border-[#CFE3D8]"
                          }`}
                          onPress={() =>
                            setEditForm((prev) => ({ ...prev, category }))
                          }
                          activeOpacity={0.85}
                        >
                          <Text
                            className={`text-xs font-medium ${
                              active ? "text-white" : "text-[#3E6557]"
                            }`}
                          >
                            {category}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  <PrimaryButton
                    title={savingId === item.id ? "Saving..." : "Save"}
                    onPress={() => saveChanges(item.id)}
                    className="w-full"
                  />
                  <PrimaryButton
                    title="Cancel"
                    onPress={cancelEditing}
                    className="w-full bg-[#EAF2EE]"
                    textClassName="text-[#1B4D3A]"
                  />
                </View>
              ) : (
                <View>
                  <Text className="text-[#0E251C] text-lg font-semibold">{item?.name}</Text>
                  <Text className="text-[#60766D] mt-1" numberOfLines={1}>
                    {item?.address}
                  </Text>
                  <View className="flex-row items-center mt-2">
                    <Ionicons name="layers-outline" size={14} color="#3B6D59" />
                    <Text className="text-[#3B6D59] ml-1 mr-3">
                      {item?.category || "Not set"}
                    </Text>
                    <Ionicons name="restaurant-outline" size={14} color="#3B6D59" />
                    <Text className="text-[#3B6D59] ml-1">
                      {item?.tablesRemaining ?? "--"} tables
                    </Text>
                  </View>
                  <PrimaryButton
                    title="Edit"
                    onPress={() => startEditing(item)}
                    className="mt-3"
                  />
                </View>
              )}
            </SurfaceCard>
          )}
        />
      )}
    </SafeAreaView>
  );
}
