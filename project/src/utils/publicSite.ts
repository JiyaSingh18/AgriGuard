import { config } from './config';

export function hasGeminiApiKey(): boolean {
  return config.GEMINI_API_KEY.length > 0;
}

export function hasOpenWeatherApiKey(): boolean {
  return config.OPENWEATHER_API_KEY.length > 0;
}

export function geminiUnavailableNote(language: 'en' | 'hi'): string {
  if (language === 'hi') {
    return 'इस सार्वजनिक साइट पर Gemini चैट उपलब्ध नहीं है, क्योंकि कोई API कुंजी सेट नहीं है।';
  }
  return 'Gemini chat is not available on this public site because no API key is configured.';
}

export function geminiWelcome(language: 'en' | 'hi'): string {
  if (language === 'hi') {
    return 'सार्वजनिक AgriGuard साइट पर आपका स्वागत है। Gemini चैट यहाँ उपलब्ध नहीं है, क्योंकि कोई API कुंजी सेट नहीं है। शेड्यूलर और खर्च ट्रैकर इस ब्राउज़र में काम करते हैं।';
  }
  return 'Welcome to the public AgriGuard site. Gemini chat is not available here because no API key is configured. The scheduler and expense tracker still work in this browser.';
}

export function weatherUnavailableNote(language: 'en' | 'hi'): string {
  if (!hasOpenWeatherApiKey()) {
    if (language === 'hi') {
      return 'इस सार्वजनिक साइट पर लाइव मौसम उपलब्ध नहीं है, क्योंकि OpenWeather API कुंजी सेट नहीं है।';
    }
    return 'Live weather is not available on this public site because no OpenWeather API key is configured.';
  }
  if (language === 'hi') {
    return 'यह पृष्ठ OpenWeather से लाइव मौसम नहीं माँगता।';
  }
  return 'This page does not request live weather from OpenWeather.';
}
