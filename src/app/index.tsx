import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  HumanOSColors,
  HumanOSGlass
} from '@/constants/humanos-theme';
import { saveReflection } from '@/lib/memory';

// --- Types ---
interface User {
  displayName?: string;
}

interface WeatherForecast {
  day: string;
  high: number;
  low: number;
  icon: string;
}

interface WeatherData {
  temp: number;
  condition: string;
  high: number;
  low: number;
}

// --- Weather Code Mapping ---
const getWeatherCondition = (code: number): string => {
  const map: Record<number, string> = {
    0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
    45: 'Fog', 61: 'Rain', 95: 'Thunderstorm'
  };
  return map[code] || 'Variable';
};

export default function HomeScreen() {
  const authUser = { displayName: 'Harisha' };
  const userName = authUser.displayName;
  const [reflection, setReflection] = useState('');
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [insightLoading, setInsightLoading] = useState(true);
  
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<WeatherForecast[]>([]);
  const [weatherLoading, setWeatherLoading] = useState(true);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const hour = new Date().getHours();

let greeting = 'Good Evening 🌙';

if (hour >= 0 && hour < 12) {
  greeting = 'Good Morning ☀️';
} else if (hour >= 12 && hour < 16) {
  greeting = 'Good Afternoon 🌤️';
} else {
  greeting = 'Good Evening 🌙';
}
  const fetchGemini = async () => {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.EXPO_PUBLIC_GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: "Provide a calm, thoughtful daily reflection in under 40 words." }] }] }),
      });
      const data = await response.json();
      setAiInsight(data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "Take a moment to notice what feels important today.");
    } catch {
      setAiInsight("Take a moment to notice what feels important today.");
    } finally {
      setInsightLoading(false);
    }
  };

  const fetchWeather = async () => {
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`);
      const data = await res.json();
      
      setWeather({
        temp: Math.round(data.current.temperature_2m),
        condition: getWeatherCondition(data.current.weather_code),
        high: Math.round(data.daily.temperature_2m_max[0]),
        low: Math.round(data.daily.temperature_2m_min[0]),
      });

      setForecast(data.daily.time.slice(1, 4).map((time: string, i: number) => ({
        day: new Date(time).toLocaleDateString('en-US', { weekday: 'short' }),
        high: Math.round(data.daily.temperature_2m_max[i + 1]),
        low: Math.round(data.daily.temperature_2m_min[i + 1]),
        icon: '🌤️'
      })));
    } catch (e) {
      console.error(e);
    } finally {
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 1000, useNativeDriver: true }),
    ]).start();
    fetchGemini();
    fetchWeather();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <View style={styles.header}>
          <Text style={styles.greetingLine}>{greeting}</Text>            
          <Text style={styles.userName}>{userName}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Emotional Check-In</Text>
            <Text style={styles.cardValue}>How are you feeling right now?</Text>
            <Text style={styles.cardHint}>Present, grounded, and open to a gentle pace.</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Today's Intention</Text>
            <Text style={styles.cardValue}>Lead with clarity over urgency.</Text>
            <Text style={styles.cardHint}>Make room for one meaningful action at a time.</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>HumanOS Insight</Text>
            {insightLoading ? <ActivityIndicator color={HumanOSColors.textMuted} /> : <Text style={styles.cardValue}>{aiInsight}</Text>}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Today's Weather</Text>
            {weatherLoading ? <ActivityIndicator color={HumanOSColors.textMuted} /> : (
              <Text style={styles.cardValue}>☀️ {weather?.temp}°C • {weather?.condition}</Text>
            )}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Weather Forecast</Text>
            {forecast.map((f, i) => (
              <Text key={i} style={styles.forecastItem}>{f.icon} {f.day} • {f.high}°C / {f.low}°C</Text>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardLabel}>Reflection</Text>
            <TextInput style={styles.reflectionInput} placeholder="What deserves your attention today?" placeholderTextColor="#666" value={reflection} onChangeText={setReflection} multiline />
            <TouchableOpacity style={styles.saveButton} onPress={() => saveReflection(reflection, 'calm')}><Text style={styles.saveButtonText}>Save Reflection</Text></TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: HumanOSColors.background },
  scrollContent: { padding: 24 },
  header: { marginBottom: 32, marginTop: 40 },
  greetingLine: { color: HumanOSColors.textSecondary, fontSize: 20 },
  userName: { color: HumanOSColors.textPrimary, fontSize: 64, fontWeight: '700', letterSpacing: -2 },
  card: { ...HumanOSGlass.card, padding: 24, marginBottom: 20 },
  cardLabel: { color: HumanOSColors.textMuted, fontSize: 12, textTransform: 'uppercase', marginBottom: 12 },
  cardValue: { color: HumanOSColors.textPrimary, fontSize: 18, lineHeight: 26 },
  cardHint: { color: HumanOSColors.textSecondary, marginTop: 8, fontSize: 14 },
  forecastItem: { color: HumanOSColors.textPrimary, fontSize: 16, marginVertical: 4 },
  reflectionInput: { backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 16, color: '#fff', minHeight: 100, marginBottom: 16 },
  saveButton: { backgroundColor: HumanOSColors.buttonPrimary, padding: 16, borderRadius: 16, alignItems: 'center' },
  saveButtonText: { color: '#000', fontWeight: '600' }
});
