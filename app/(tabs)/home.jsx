import {
  View,
  Text,
  Platform,
  ScrollView,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { db } from "../../config/firebaseConfig";
import { collection, query, getDocs } from "firebase/firestore";
import { AppTheme } from "../../theme/colors";
import SectionHeader from "../../components/ui/SectionHeader";
import RestaurantCard from "../../components/ui/RestaurantCard";
import Ionicons from "@expo/vector-icons/Ionicons";
import BrandLogo from "../../components/ui/BrandLogo";
import {
  EXPERIENCE_CATEGORIES,
  getRestaurantCategory,
} from "../../utils/restaurantMeta";
import fallbackImage from "../../assets/images/homeBanner.png";
import {
  IMAGE_WIDTH_HERO,
  collectRestaurantImagePrefetchUrls,
  normalizeImageUrl,
  optimizeImageUrl,
} from "../../utils/imageUrl";

export default function Home() {
  const router = useRouter();
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const { width } = useWindowDimensions();
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);

  const renderItems = ({ item }) => (
    <RestaurantCard
      item={item}
      onPress={() => router.push(`/restaurant/${item.name}`)}
    />
  );

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant?.name?.toLowerCase().includes(search.trim().toLowerCase())
  );

  const getRestaurants = async () => {
    const q = query(collection(db, "restaurants"));
    const res = await getDocs(q);

    const fetchedRestaurants = [];
    res.forEach((item) => {
      fetchedRestaurants.push(item.data());
    });
    setRestaurants(fetchedRestaurants);
    const prefetchUrls = collectRestaurantImagePrefetchUrls(fetchedRestaurants);
    if (prefetchUrls.length > 0) {
      Image.prefetch(prefetchUrls, "memory-disk").catch(() => {});
    }
  };

  useEffect(() => {
    getRestaurants();
  }, []);

  const activeRestaurants = filteredRestaurants.length ? filteredRestaurants : restaurants;
  const groupedByExperience = EXPERIENCE_CATEGORIES.map((category) => ({
    category,
    items: activeRestaurants.filter(
      (restaurant, index) => getRestaurantCategory(restaurant, index) === category
    ),
  }));

  const carouselSlideWidth = Math.max(0, width - 32);
  const featuredRestaurants = (restaurants || []).slice(0, 6);

  return (
    <SafeAreaView
      style={[
        { backgroundColor: AppTheme.colors.background, flex: 1 },
        Platform.OS === "android" && { paddingBottom: 25 },
        Platform.OS === "ios" && { paddingBottom: 20 },
      ]}
    >
      <ScrollView>
        <View className="mx-4 mt-2">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <BrandLogo size={52} />
              <View className="ml-3">
                <Text className="text-[#0F2C22] text-xl font-bold">Mez</Text>
                <Text className="text-[#7E938A] text-xs">
                  Book your perfect table
                </Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.88}
              className="w-12 h-12 rounded-full bg-white border border-[#E1EEE7] items-center justify-center"
            >
              <Ionicons name="notifications-outline" size={22} color="#0F2C22" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="mx-4 mt-5 mb-4">
          <View className="flex-row items-center bg-white border border-[#E1EEE7] rounded-[26px] px-4 py-4">
            <Ionicons name="search" size={20} color="#6A8077" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search restaurants, cuisines, or locations"
              placeholderTextColor="#8BA096"
              className="ml-3 flex-1 text-[#16231E] text-base"
            />
            <TouchableOpacity
              activeOpacity={0.88}
              className="w-10 h-10 rounded-2xl bg-[#F4FAF7] border border-[#E1EEE7] items-center justify-center"
            >
              <Ionicons name="options-outline" size={20} color="#0F2C22" />
            </TouchableOpacity>
          </View>
        </View>

        {featuredRestaurants.length > 0 && (
          <View className="mb-4">
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              snapToInterval={carouselSlideWidth}
              decelerationRate="fast"
              onMomentumScrollEnd={(e) => {
                const x = e?.nativeEvent?.contentOffset?.x ?? 0;
                const nextIndex = Math.round(x / (carouselSlideWidth || 1));
                setActiveCarouselIndex(
                  Math.min(
                    Math.max(0, nextIndex),
                    Math.max(0, featuredRestaurants.length - 1)
                  )
                );
              }}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            >
              {featuredRestaurants.map((restaurant, index) => {
                const imageUrl = normalizeImageUrl(restaurant?.image);
                const optimizedUri = imageUrl ? optimizeImageUrl(imageUrl, IMAGE_WIDTH_HERO) : null;
                const source = optimizedUri ?? fallbackImage;
                return (
                  <View
                    key={`${restaurant?.name ?? "featured"}-${index}`}
                    style={{ width: carouselSlideWidth }}
                  >
                    <TouchableOpacity
                      activeOpacity={0.92}
                      onPress={() => router.push(`/restaurant/${restaurant?.name}`)}
                      className="rounded-[26px] overflow-hidden border border-[#E1EEE7] bg-white"
                    >
                      <Image
                        source={source}
                        placeholder={fallbackImage}
                        placeholderContentFit="cover"
                        contentFit="cover"
                        cachePolicy="memory-disk"
                        priority={index === 0 ? "high" : "normal"}
                        recyclingKey={optimizedUri ?? `hero-${restaurant?.name}`}
                        transition={80}
                        style={{ width: "100%", height: 220 }}
                      />
                      <View className="px-4 py-4">
                        <Text className="text-[#0F2C22] text-xl font-bold" numberOfLines={1}>
                          {restaurant?.name}
                        </Text>
                        {!!restaurant?.address && (
                          <Text className="text-[#7E938A] text-sm mt-1" numberOfLines={1}>
                            {restaurant?.address}
                          </Text>
                        )}
                      </View>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </ScrollView>

            <View className="flex-row justify-center items-center mt-3">
              {featuredRestaurants.map((_, index) => {
                const active = index === activeCarouselIndex;
                return (
                  <View
                    key={`carousel-dot-${index}`}
                    style={{
                      width: active ? 26 : 8,
                      height: 8,
                      borderRadius: 999,
                      marginHorizontal: 6,
                      backgroundColor: active ? "#0F2C22" : "#CFE2D9",
                    }}
                  />
                );
              })}
            </View>
          </View>
        )}

        {restaurants.length === 0 ? (
          <ActivityIndicator animating color={AppTheme.colors.accent} />
        ) : (
          groupedByExperience.map(({ category, items }) => (
            <View key={category}>
              <SectionHeader title={category} className="pt-3" />
              {items.length > 0 ? (
                <FlatList
                  data={items}
                  renderItem={renderItems}
                  horizontal
                  contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled
                  initialNumToRender={4}
                  maxToRenderPerBatch={6}
                  windowSize={5}
                  removeClippedSubviews
                  keyExtractor={(item, index) => `${item?.name ?? "restaurant"}-${category}-${index}`}
                />
              ) : (
                <View className="px-4 pb-3">
                  <Text className="text-[#90A49B] text-sm">
                    No restaurants available in this section.
                  </Text>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}