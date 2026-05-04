export const EXPERIENCE_CATEGORIES = [
  "Fine Dining",
  "Rooftop Terrace",
  "New Opening",
];

const DEFAULT_TABLE_COUNTS = [2, 3, 4, 5, 6, 7];

const hashString = (value = "") => {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

const normalizeCategory = (category = "") => {
  const normalized = String(category).trim().toLowerCase();
  return EXPERIENCE_CATEGORIES.find(
    (label) => label.toLowerCase() === normalized
  );
};

export const getRestaurantCategory = (restaurant, index = 0) => {
  const fromData = normalizeCategory(restaurant?.category);
  if (fromData) {
    return fromData;
  }

  const seed = hashString(restaurant?.name || `${index}`);
  return EXPERIENCE_CATEGORIES[seed % EXPERIENCE_CATEGORIES.length];
};

export const getTablesRemaining = (restaurant, index = 0) => {
  const fromData = Number(restaurant?.tablesRemaining);
  if (Number.isFinite(fromData) && fromData > 0) {
    return Math.floor(fromData);
  }

  const seed = hashString(restaurant?.name || `${index}`);
  return DEFAULT_TABLE_COUNTS[seed % DEFAULT_TABLE_COUNTS.length];
};
