import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import Ionicons from "@expo/vector-icons/Ionicons";
import { AppTheme } from "../../theme/colors";
import fallbackImage from "../../assets/images/homeBanner.png";
import {
  IMAGE_WIDTH_CARD,
  normalizeImageUrl,
  optimizeImageUrl,
} from "../../utils/imageUrl";
import { getTablesRemaining } from "../../utils/restaurantMeta";

const CARD_RADIUS = 20;

const RestaurantCard = ({ item, onPress }) => {
  const titleSize = AppTheme?.typography?.title ?? 18;
  const [hasImageError, setHasImageError] = React.useState(false);
  const imageUrl = normalizeImageUrl(item?.image);
  const optimizedUri =
    !hasImageError && imageUrl ? optimizeImageUrl(imageUrl, IMAGE_WIDTH_CARD) : null;
  const tablesRemaining = getTablesRemaining(item);

  return (
    <TouchableOpacity onPress={onPress} className="w-56 mr-4" activeOpacity={0.92}>
      <View
        className="bg-[#0B2A20] border-2 border-[#3A7A5F] overflow-hidden"
        style={{ borderRadius: CARD_RADIUS }}
      >
        <Image
          source={optimizedUri ?? fallbackImage}
          placeholder={fallbackImage}
          placeholderContentFit="cover"
          contentFit="cover"
          cachePolicy="memory-disk"
          priority="normal"
          recyclingKey={optimizedUri ?? `local-${item?.name ?? "card"}`}
          transition={80}
          onError={() => {
            console.log("Restaurant card image failed:", item?.image);
            setHasImageError(true);
          }}
          style={{
            height: 150,
            width: "100%",
            borderTopLeftRadius: CARD_RADIUS - 2,
            borderTopRightRadius: CARD_RADIUS - 2,
          }}
        />

        <View className="bg-[#2D5E46] py-2 px-3">
          <Text className="text-white text-center text-[12px] font-semibold">
            {tablesRemaining} tables remaining
          </Text>
        </View>

        <View className="px-3 pt-3 pb-3">
          <View className="flex-row justify-between items-start">
            <Text
              style={{ fontSize: titleSize }}
              className="text-white font-semibold flex-1 pr-2"
              numberOfLines={2}
            >
              {item?.name}
            </Text>
            <View className="items-end pt-0.5">
              <View className="flex-row items-center">
                <Text className="text-white text-sm font-semibold">Book now</Text>
                <Ionicons name="chevron-forward" size={15} color="#FFFFFF" style={{ marginLeft: 2 }} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default RestaurantCard;
