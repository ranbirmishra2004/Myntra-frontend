import AsyncStorage from '@react-native-async-storage/async-storage';

const RECENTLY_VIEWED_KEY = 'recentlyViewedProducts';
const MAX_RECENTLY_VIEWED = 10; // Limit the number of recently viewed items

/**
 * Adds a product to the recently viewed list.
 * Ensures no duplicates and keeps the list ordered by most recent.
 * @param {object} product - The product object to add. Must have a unique 'id' property.
 */
export const addRecentlyViewedProduct = async (product) => {
  try {
    let recentlyViewed = await getRecentlyViewedProducts();

    // Remove duplicates: Filter out the product if it already exists
    recentlyViewed = recentlyViewed.filter(item => item._id !== product._id);

    // Add the new product to the beginning of the array with necessary properties
    recentlyViewed.unshift({
      _id: product._id,
      name: product.name,
      price: product.price,
      images: product.images,
      brand: product.brand,
    });

    // Limit the array size
    if (recentlyViewed.length > MAX_RECENTLY_VIEWED) {
      recentlyViewed = recentlyViewed.slice(0, MAX_RECENTLY_VIEWED);
    }

    await AsyncStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(recentlyViewed));
  } catch (error) {
    console.error('Error adding recently viewed product:', error);
  }
};

/**
 * Retrieves the list of recently viewed products from local storage.
 * @returns {Promise<Array>} - A promise that resolves to an array of product objects.
 */
export const getRecentlyViewedProducts = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(RECENTLY_VIEWED_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error getting recently viewed products:', error);
    return [];
  }
};

/**
 * Clears all recently viewed products from local storage.
 */
export const clearRecentlyViewedProducts = async () => {
  try {
    await AsyncStorage.removeItem(RECENTLY_VIEWED_KEY);
    console.log('Recently viewed products cleared.');
  } catch (error) {
    console.error('Error clearing recently viewed products:', error);
  }
};
