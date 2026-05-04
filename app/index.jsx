import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SurfaceCard from "../components/ui/SurfaceCard";
import { AppTheme } from "../theme/colors";
const entryImg = require("../assets/images/indexscreen.png");
// const logo = require("../assets/images/dinetimelogo.png");

export default function Index() {
  const router = useRouter(); 
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FBF7F2" }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 18 }}>
        <View className="pt-2">
          <View className="flex-row justify-end">
            <View className="flex-row items-center bg-white/70 border border-[#EDE4D8] rounded-full px-3 py-2">
              <Ionicons name="star" size={14} color="#B88C43" />
              <Text className="ml-2 text-[#4F4B43] text-xs font-semibold">
                Book. Dine. Delight.
              </Text>
            </View>
          </View>

          <View className="items-center mt-8">
            <Text
              style={{ letterSpacing: 1 }}
              className="text-[#0F2C22] text-[56px] font-extrabold"
            >
              Mez
            </Text>
            <Text className="text-[#6E6A60] text-[13px] tracking-widest mb-4">
              book your perfect table
            </Text>
          </View>

          <View className="items-center mt-8">
            <View
              style={{
                width: "80%",
                height: 340,
                borderTopLeftRadius: 180,
                borderTopRightRadius: 180,
                borderBottomLeftRadius: 24,
                borderBottomRightRadius: 24,
                overflow: "hidden",
                backgroundColor: "#F3EEE6",
                borderWidth: 1,
                borderColor: "#EEE3D6",
              }}
            >
              <Image
                source={entryImg}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
            </View>
          </View>
        </View>

        <View className="flex-1 justify-end pb-8 mt-8">
          <SurfaceCard className="w-full p-4 bg-white/70 border-[#EEE3D6]">
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => router.push("/signup")}
              className="bg-[#0B2A20] rounded-2xl py-4 px-4 flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                <Ionicons name="person-outline" size={20} color="#E8FFF3" />
                <Text className="ml-3 text-[#E8FFF3] text-base font-semibold">
                  Sign Up
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#B88C43" />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => router.push("/home")}
              className="mt-3 bg-white rounded-2xl py-4 px-4 flex-row items-center justify-between border border-[#EEE3D6]"
            >
              <View className="flex-row items-center">
                <Ionicons name="person-outline" size={20} color="#7E938A" />
                <Text className="ml-3 text-[#0F2C22] text-base font-semibold">
                  Guest User
                </Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="#7E938A" />
            </TouchableOpacity>

            <View className="flex-row items-center justify-center my-4">
              <View className="border-b border-[#E6DCCF] flex-1 mr-3" />
              <Text className="text-xs font-semibold text-[#6E6A60]">or</Text>
              <View className="border-b border-[#E6DCCF] flex-1 ml-3" />
            </View>

            <TouchableOpacity
              className="flex-row justify-center items-center"
              onPress={() => router.push("/signin")}
              activeOpacity={0.85}
            >
              <Text className="text-[#2A2A2A] font-semibold">
                Already have an account?{" "}
              </Text>
              <Text className="font-semibold underline text-[#0B2A20]">
                Sign In
              </Text>
            </TouchableOpacity>
          </SurfaceCard>
        </View>

        <StatusBar
          barStyle={"dark-content"}
          backgroundColor={AppTheme.colors.background}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
