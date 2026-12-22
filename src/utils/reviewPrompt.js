import AsyncStorage from '@react-native-async-storage/async-storage';
import * as StoreReview from 'expo-store-review';

const DAYS_KEY = 'svaraOpenDays';
const ASKED_KEY = 'svaraReviewAsked';
const MIN_OPEN_DAYS = 3;

// Asks for a Google Play review once, after the app was opened on 3 different
// days. Google Play decides whether the review sheet is actually shown.
export async function maybeAskForReview() {
  try {
    if (await AsyncStorage.getItem(ASKED_KEY)) return;
    const days = JSON.parse((await AsyncStorage.getItem(DAYS_KEY)) || '[]');
    const today = new Date().toDateString();
    if (!days.includes(today)) {
      days.push(today);
      await AsyncStorage.setItem(DAYS_KEY, JSON.stringify(days));
    }
    if (days.length < MIN_OPEN_DAYS) return;
    if (!(await StoreReview.isAvailableAsync())) return;
    await AsyncStorage.setItem(ASKED_KEY, 'true');
    await StoreReview.requestReview();
  } catch (e) { console.log(`[Review] ${e?.message || e}`); }
}
