import React, { useEffect, useMemo, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { authClient } from './src/lib/auth-client';
import { authenticatedApiFetch } from './src/lib/api-client';
import {
  Alert,
  Animated,
  Image,
  ImageBackground,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const flowers = [
  {
    id: 'rose',
    name: 'Garden Rose',
    subtitle: 'Romantic • Full sun',
    category: 'Outdoor',
    scientificName: 'Rosa',
    description: 'Roses are popular ornamental flowers known for their layered petals and fragrance. They are available in many colours and varieties.',
    sunlight: 'At least 6 hours of direct sunlight',
    watering: 'Water deeply when the top soil begins to feel dry. Avoid keeping the roots waterlogged.',
    care: 'Prune faded flowers and provide good air circulation to help keep the plant healthy.',
    image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=900',
  },
  {
    id: 'orchid',
    name: 'Phalaenopsis Orchid',
    subtitle: 'Elegant • Indirect light',
    category: 'Indoor',
    scientificName: 'Phalaenopsis',
    description: 'Phalaenopsis orchids are graceful flowering plants often grown indoors. Their blooms can last for several weeks with suitable care.',
    sunlight: 'Bright, indirect light',
    watering: 'Water when the potting medium is nearly dry. Let excess water drain away.',
    care: 'Use a well-draining orchid mix and avoid leaving water in the crown of the leaves.',
    image: 'https://images.unsplash.com/photo-1566907225472-514a3c9e7c9b?w=900',
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    subtitle: 'Cheerful • Full sun',
    category: 'Outdoor',
    scientificName: 'Helianthus annuus',
    description: 'Sunflowers are cheerful annual plants that produce large flower heads and are loved by pollinators.',
    sunlight: 'Full sun, around 6–8 hours daily',
    watering: 'Water regularly while young and during dry periods. Water the soil rather than the leaves.',
    care: 'Grow in fertile, well-draining soil and support tall varieties when needed.',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900',
  },
  {
    id: 'lily',
    name: 'Pink Lily',
    subtitle: 'Graceful • Bright light',
    category: 'Indoor',
    scientificName: 'Lilium',
    description: 'Lilies are elegant flowering plants with striking blooms. Many varieties grow well in bright locations with good drainage.',
    sunlight: 'Bright light; requirements vary by variety',
    watering: 'Keep soil lightly moist during active growth, without allowing it to become waterlogged.',
    care: 'Remove faded flowers and keep the foliage until it naturally yellows.',
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c9196c0?w=900',
  },
  {
    id: 'hibiscus',
    name: 'Tropical Hibiscus',
    subtitle: 'Vibrant • Full sun',
    category: 'Tropical',
    scientificName: 'Hibiscus rosa-sinensis',
    description: 'Tropical hibiscus is a flowering shrub with large, colourful blooms that bring a bright look to warm-climate gardens.',
    sunlight: 'At least 6 hours of direct sunlight',
    watering: 'Water thoroughly when the surface of the soil starts to dry. Increase attention during hot, dry weather.',
    care: 'Use well-draining soil and prune lightly to encourage a bushy shape.',
    image: 'https://images.unsplash.com/photo-1597055181300-e3633a917d4f?w=900',
  },
  {
    id: 'jasmine',
    name: 'Jasmine',
    subtitle: 'Fragrant • Bright light',
    category: 'Tropical',
    scientificName: 'Jasminum',
    description: 'Jasmine is loved for its delicate flowers and sweet fragrance. Different jasmine species grow as shrubs or climbers.',
    sunlight: 'Bright light; many varieties enjoy some direct sun',
    watering: 'Water when the upper layer of soil begins to dry, adjusting for the season.',
    care: 'Provide support for climbing varieties and trim after flowering when appropriate.',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=900',
  },
  {
    id: 'marigold',
    name: 'Marigold',
    subtitle: 'Easy to grow • Sunny spots',
    category: 'Outdoor',
    scientificName: 'Tagetes',
    description: 'Marigolds are cheerful, easy-to-grow annual flowers that add warm shades of yellow and orange to garden beds and pots.',
    sunlight: 'Full sun',
    watering: 'Water at the base when the soil begins to dry; avoid constantly soggy soil.',
    care: 'Remove spent blooms regularly to encourage more flowers.',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=900',
  },
  {
    id: 'anthurium',
    name: 'Anthurium',
    subtitle: 'Tropical • Indirect light',
    category: 'Indoor',
    scientificName: 'Anthurium andraeanum',
    description: 'Anthuriums are tropical houseplants known for glossy leaves and long-lasting, heart-shaped colourful spathes.',
    sunlight: 'Bright, indirect light',
    watering: 'Water when the top few centimetres of potting mix feel dry.',
    care: 'Keep in a warm, humid spot and use a loose, well-draining potting mix.',
    image: 'https://images.unsplash.com/photo-1597055181300-e3633a917d4f?w=900',
  },
];

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://bloomspace-api.nilshamunasinghe.workers.dev';

const categories = [
  { name: 'All', icon: '✿' },
  { name: 'Indoor', icon: '🪴' },
  { name: 'Outdoor', icon: '🌷' },
  { name: 'Tropical', icon: '🌺' },
];


const AllPagesFlowerMotion = () => {
  const floatValues = React.useRef(
    Array.from({ length: 7 }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const animations = floatValues.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 350),
          Animated.timing(value, {
            toValue: 1,
            duration: 4200 + index * 260,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 4200 + index * 260,
            useNativeDriver: true,
          }),
        ])
      )
    );
    animations.forEach((animation) => animation.start());
    return () => animations.forEach((animation) => animation.stop());
  }, [floatValues]);

  const flowerImages = [
    flowers[0].image,
    flowers[1].image,
    flowers[3].image,
    flowers[4].image,
    flowers[5].image,
    flowers[6].image,
    flowers[7].image,
  ];
  const flowerPositions = [
    styles.globalFlowerOne,
    styles.globalFlowerTwo,
    styles.globalFlowerThree,
    styles.globalFlowerFour,
    styles.globalFlowerFive,
    styles.globalFlowerSix,
    styles.globalFlowerSeven,
  ];

  return (
    <View pointerEvents="none" style={styles.globalFlowerLayer}>
      {flowerImages.map((uri, index) => {
        const motion = floatValues[index];
        return (
          <Animated.Image
            key={index}
            source={{ uri }}
            resizeMode="cover"
            style={[
              styles.globalFloatingFlower,
              flowerPositions[index],
              {
                opacity: motion.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0.08, 0.2, 0.08],
                }),
                transform: [
                  {
                    translateY: motion.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0, index % 2 === 0 ? -20 : 20],
                    }),
                  },
                  {
                    rotate: motion.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['-8deg', '8deg'],
                    }),
                  },
                ],
              },
            ]}
          />
        );
      })}
    </View>
  );
};

export default function App() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);
  const [identificationHistory, setIdentificationHistory] = useState([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [selectedFlower, setSelectedFlower] = useState(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [identifyModalVisible, setIdentifyModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [identifyLoading, setIdentifyLoading] = useState(false);
  const [identificationResult, setIdentificationResult] = useState(null);
  const [identificationError, setIdentificationError] = useState('');
  const [careGuideVisible, setCareGuideVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);
  const [authVisible, setAuthVisible] = useState(true);
  const [authMode, setAuthMode] = useState('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authPasswordVisible, setAuthPasswordVisible] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [careReminders, setCareReminders] = useState([]);
  const [remindersLoaded, setRemindersLoaded] = useState(false);
  const [reminderModalVisible, setReminderModalVisible] = useState(false);
  const [reminderFlowerId, setReminderFlowerId] = useState('rose');
  const [reminderTask, setReminderTask] = useState('Watering');
  const [reminderFrequency, setReminderFrequency] = useState('Daily');
  const [reminderTime, setReminderTime] = useState('08:00');
  const [weatherCity, setWeatherCity] = useState('Kalutara');
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [serviceBookings, setServiceBookings] = useState([]);
  const [serviceBookingsLoading, setServiceBookingsLoading] = useState(false);
  const [adminBookings, setAdminBookings] = useState([]);
  const [adminSavingBookingId, setAdminSavingBookingId] = useState(null);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    serviceType: 'Custom bouquet', eventDate: '', venue: '', phone: '',
    guestCount: '1', colourTheme: '', note: '',
  });
  const [adminAccess, setAdminAccess] = useState(false);
  const [adminOrders, setAdminOrders] = useState([]);
  const [adminOrdersLoading, setAdminOrdersLoading] = useState(false);
  const [adminSavingOrderId, setAdminSavingOrderId] = useState(null);
  const [catalogueFlowers, setCatalogueFlowers] = useState(flowers);
  const [adminFlowers, setAdminFlowers] = useState([]);
  const [adminFlowerFormVisible, setAdminFlowerFormVisible] = useState(false);
  const [adminEditingFlowerId, setAdminEditingFlowerId] = useState(null);
  const [adminSavingFlower, setAdminSavingFlower] = useState(false);
  const [adminFlowerForm, setAdminFlowerForm] = useState({
    id: '', name: '', subtitle: '', category: 'Outdoor', scientificName: '',
    description: '', sunlight: '', watering: '', care: '', image: '',
  });
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutNote, setCheckoutNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on delivery');
  const [deliveryMethod, setDeliveryMethod] = useState('Home delivery');

  const visibleFlowers = useMemo(() => {
    return catalogueFlowers.filter((flower) => {
      const searchTerm = search.trim().toLowerCase();
      const matchesSearch =
        flower.name.toLowerCase().includes(searchTerm) ||
        flower.scientificName.toLowerCase().includes(searchTerm);
      const matchesCategory =
        selectedCategory === 'All' || flower.category === selectedCategory;
      const matchesFavorites = activeTab !== 'Favorites' || favorites.includes(flower.id);
      return matchesSearch && matchesCategory && matchesFavorites;
    });
  }, [catalogueFlowers, search, selectedCategory, activeTab, favorites]);

  const toggleFavorite = (id) => {
    setFavorites((current) => {
      const updated = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      return updated;
    });
  };

  const openIdentify = () => setIdentifyModalVisible(true);

  const openFlowerDetails = (flower) => { setSelectedFlower(flower); setDetailQuantity(1); };

  const addToCart = (flower, quantity = 1) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === flower.id);
      if (existing) return current.map((item) => item.id === flower.id ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { ...flower, quantity }];
    });
    Alert.alert('Added to your basket 🌸', flower.name + ' has been added. Final pricing will be confirmed by BloomSpace.');
  };

  const updateCartQuantity = (flowerId, change) => {
    setCartItems((current) => current
      .map((item) => item.id === flowerId ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  };

  const submitOrderRequest = async () => {
    if (!checkoutAddress.trim() || !checkoutPhone.trim()) {
      Alert.alert('A little more information', 'Please enter your delivery address and contact number.');
      return;
    }
    if (cartItems.length === 0) return;

    try {
      const result = await authenticatedApiFetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            id: item.id,
            name: item.name,
            scientificName: item.scientificName || '',
            image: item.image || '',
            quantity: item.quantity,
          })),
          address: checkoutAddress.trim(),
          phone: checkoutPhone.trim(),
          note: checkoutNote.trim(),
          paymentMethod,
          deliveryMethod,
        }),
      });
      if (!result.order) throw new Error('The order was not returned by the BloomSpace service.');
      setOrders((current) => [result.order, ...current]);
      setCartItems([]);
      setActiveTab('Orders');
      Alert.alert('Request submitted 🌷', 'Your order request has been saved. BloomSpace will confirm availability, final prices and payment details.');
    } catch (error) {
      Alert.alert('Could not submit order', error.message || 'Please check your connection and try again.');
    }
  };

  const submitServiceBooking = async () => {
    if (!authUser) {
      openAuth('login');
      return;
    }
    if (!bookingForm.eventDate.trim() || !bookingForm.venue.trim() || !bookingForm.phone.trim()) {
      Alert.alert('A few details are missing', 'Please enter the event date, venue and contact number.');
      return;
    }
    setBookingSubmitting(true);
    try {
      const result = await authenticatedApiFetch('/api/service-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...bookingForm,
          guestCount: Number(bookingForm.guestCount || 1),
        }),
      });
      if (!result.booking) throw new Error('Your booking request could not be confirmed.');
      setServiceBookings((current) => [result.booking, ...current]);
      setBookingForm({ serviceType: 'Custom bouquet', eventDate: '', venue: '', phone: '', guestCount: '1', colourTheme: '', note: '' });
      Alert.alert('Request received 🌷', 'Your floral service request has been saved. BloomSpace will contact you to discuss availability and pricing.');
    } catch (error) {
      Alert.alert('Could not send request', error.message || 'Please try again.');
    } finally {
      setBookingSubmitting(false);
    }
  };

  const updateAdminBookingStatus = async (bookingNumber, status) => {
    setAdminSavingBookingId(bookingNumber);
    try {
      await authenticatedApiFetch('/api/admin/service-bookings/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingNumber, status }),
      });
      setAdminBookings((current) => current.map((booking) => booking.id === bookingNumber ? { ...booking, status } : booking));
    } catch (error) {
      Alert.alert('Could not update booking', error.message || 'Please try again.');
    } finally {
      setAdminSavingBookingId(null);
    }
  };

  const openAuth = (mode = 'login') => {
    setAuthMode(mode);
    setAuthError('');
    setAuthPasswordVisible(false);
    setAuthVisible(true);
  };

  // Neon Auth stores the mobile session securely through the Expo client plugin.
  const submitAuthForm = async () => {
    const email = authEmail.trim().toLowerCase();
    if (authMode === 'signup' && authName.trim().length < 2) {
      setAuthError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAuthError('Please enter a valid email address.');
      return;
    }
    if (authPassword.length < 8) {
      setAuthError('Your password must contain at least 8 characters.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      const result = authMode === 'signup'
        ? await authClient.signUp.email({ name: authName.trim(), email, password: authPassword })
        : await authClient.signIn.email({ email, password: authPassword });
      if (result.error) {
        setAuthError(result.error.message || 'Authentication failed. Please try again.');
        return;
      }
      if (!result.data?.user) {
        setAuthError('Neon Auth did not return a user profile. Please try again.');
        return;
      }
      setAuthUser({
        id: result.data.user.id,
        fullName: result.data.user.name || authName.trim() || email,
        email: result.data.user.email || email,
      });
      setAuthPassword('');
      setAuthError('');
      setAuthVisible(false);
      Alert.alert(
        authMode === 'signup' ? 'Welcome to BloomSpace 🌸' : 'Welcome back 🌷',
        authMode === 'signup' ? 'Your account has been created.' : 'You are now signed in.'
      );
    } catch (_error) {
      setAuthError('Could not connect to Neon Auth. Check your internet connection and try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const signOut = async () => {
    try {
      const result = await authClient.signOut();
      if (result.error) {
        Alert.alert('Could not sign out', result.error.message || 'Please try again.');
        return;
      }
      setAuthUser(null);
      setAuthPassword('');
      setActiveTab('Home');
      setAuthMode('login');
      setAuthVisible(true);
      Alert.alert('Signed out', 'You have safely signed out of BloomSpace.');
    } catch (_error) {
      Alert.alert('Could not sign out', 'Please try again.');
    }
  };

  const openReminderModal = (flower = null) => {
    setReminderFlowerId(flower ? flower.id : 'rose');
    setReminderTask('Watering');
    setReminderFrequency('Daily');
    setReminderTime('08:00');
    setReminderModalVisible(true);
  };

  const addCareReminder = async () => {
    const flower = flowers.find((item) => item.id === reminderFlowerId);
    if (!flower) return;

    try {
      let notificationId = null;
      if (Platform.OS !== 'web') {
        if (Platform.OS === 'android') {
          await Notifications.setNotificationChannelAsync('plant-care', {
            name: 'Plant care reminders',
            importance: Notifications.AndroidImportance.DEFAULT,
          });
        }
        const currentPermission = await Notifications.getPermissionsAsync();
        let permissionStatus = currentPermission.status;
        if (permissionStatus !== 'granted') {
          const requested = await Notifications.requestPermissionsAsync();
          permissionStatus = requested.status;
        }
        if (permissionStatus !== 'granted') {
          Alert.alert('Notifications are turned off', 'Allow notifications for BloomSpace in your device settings to receive care reminders.');
          return;
        }

        const [hour, minute] = reminderTime.split(':').map(Number);
        const trigger = reminderFrequency === 'Weekly'
          ? {
              type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
              weekday: new Date().getDay() + 1,
              hour,
              minute,
            }
          : {
              type: Notifications.SchedulableTriggerInputTypes.DAILY,
              hour,
              minute,
            };
        notificationId = await Notifications.scheduleNotificationAsync({
          content: {
            title: 'BloomSpace plant care 🌿',
            body: reminderTask + ' reminder for ' + flower.name + '. Check what your flower needs today.',
            data: { flowerId: flower.id, task: reminderTask },
          },
          trigger,
        });
      }

      const reminder = {
        id: String(Date.now()),
        flowerId: flower.id,
        flowerName: flower.name,
        task: reminderTask,
        frequency: reminderFrequency,
        time: reminderTime,
        notificationId,
        createdAt: new Date().toISOString(),
      };
      setCareReminders((current) => [reminder, ...current]);
      setReminderModalVisible(false);
      Alert.alert(
        'Reminder saved 🌸',
        Platform.OS === 'web'
          ? 'Your reminder is saved in this app. Device notifications are available in the mobile app.'
          : 'BloomSpace will remind you ' + reminderFrequency.toLowerCase() + ' at ' + (reminderTime === '08:00' ? '8:00 AM' : '5:00 PM') + '.'
      );
    } catch (error) {
      Alert.alert('Could not set reminder', 'Please try again. Check that BloomSpace notifications are enabled.');
    }
  };

  const removeCareReminder = async (reminder) => {
    try {
      if (reminder.notificationId && Platform.OS !== 'web') {
        await Notifications.cancelScheduledNotificationAsync(reminder.notificationId);
      }
      setCareReminders((current) => current.filter((item) => item.id !== reminder.id));
    } catch (error) {
      Alert.alert('Could not remove reminder', 'Please try again.');
    }
  };

  const getWeatherAdvice = (current) => {
    const code = current.weather_code;
    const temperature = current.temperature_2m;
    const rain = current.precipitation;
    if (rain > 0 || [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code)) {
      return {
        title: 'Rainy weather care',
        message: 'Check the soil before watering today. Move delicate potted flowers under shelter and make sure pots can drain well.',
        icon: '🌧️',
      };
    }
    if (temperature >= 32) {
      return {
        title: 'A warm day for your blooms',
        message: 'Check pots more often for dry soil. Water near the base in the cooler morning or evening, and protect sensitive plants from harsh afternoon sun.',
        icon: '☀️',
      };
    }
    if ([0, 1].includes(code)) {
      return {
        title: 'A bright day in the garden',
        message: 'Good light can help sun-loving flowers. Check each plant’s sunlight needs and avoid watering unless the soil feels dry.',
        icon: '🌤️',
      };
    }
    return {
      title: 'Gentle care for today',
      message: 'Check soil moisture and leaf condition. Water only when needed and keep plants in the light conditions they prefer.',
      icon: '🌿',
    };
  };

  const loadWeather = async () => {
    const city = weatherCity.trim();
    if (!city) {
      setWeatherError('Please enter a city or town name.');
      return;
    }
    setWeatherLoading(true);
    setWeatherError('');
    try {
      const geoResponse = await fetch(
        'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(city) + '&count=1&language=en&format=json'
      );
      if (!geoResponse.ok) throw new Error('Location search failed');
      const geoData = await geoResponse.json();
      if (!geoData.results || geoData.results.length === 0) {
        setWeather(null);
        setWeatherError('We could not find that place. Check the spelling and try again.');
        return;
      }
      const place = geoData.results[0];
      const weatherResponse = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=' + place.latitude + '&longitude=' + place.longitude + '&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto'
      );
      if (!weatherResponse.ok) throw new Error('Weather service unavailable');
      const weatherData = await weatherResponse.json();
      setWeather({
        city: place.name + (place.admin1 ? ', ' + place.admin1 : ''),
        country: place.country || '',
        current: weatherData.current,
        units: weatherData.current_units,
      });
    } catch (error) {
      setWeatherError('Weather could not be loaded right now. Please check your internet connection and try again.');
    } finally {
      setWeatherLoading(false);
    }
  };

  const getWeatherDescription = (code) => {
    if (code === 0) return 'Clear sky';
    if ([1, 2].includes(code)) return 'Mainly clear / partly cloudy';
    if (code === 3) return 'Overcast';
    if ([45, 48].includes(code)) return 'Foggy';
    if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
    if ([61, 63, 65, 66, 67].includes(code)) return 'Rain';
    if ([71, 73, 75, 77].includes(code)) return 'Snow';
    if ([80, 81, 82].includes(code)) return 'Rain showers';
    if ([95, 96, 99].includes(code)) return 'Thunderstorm';
    return 'Current conditions';
  };

  useEffect(() => {
    let isMounted = true;
    const restoreSession = async () => {
      try {
        const result = await authClient.getSession();
        if (isMounted && result.data?.user) {
          setAuthUser({
            id: result.data.user.id,
            fullName: result.data.user.name || result.data.user.email,
            email: result.data.user.email,
          });
          setAuthVisible(false);
        }
      } catch (_error) {
        // Preserve the token during temporary network outages.
      }
    };
    restoreSession();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    let isMounted = true;
    if (!authUser) {
      setAdminAccess(false);
      return () => { isMounted = false; };
    }
    authenticatedApiFetch('/api/admin/access')
      .then((result) => { if (isMounted) setAdminAccess(result.isAdmin === true); })
      .catch(() => { if (isMounted) setAdminAccess(false); });
    return () => { isMounted = false; };
  }, [authUser]);

  useEffect(() => {
    let isMounted = true;
    if (!authUser) return () => { isMounted = false; };
    authenticatedApiFetch('/api/flowers')
      .then((result) => {
        if (isMounted && Array.isArray(result.flowers) && result.flowers.length) {
          setCatalogueFlowers(result.flowers);
        }
      })
      .catch(() => {
        // Keep the built-in flower list available if the catalogue API is not configured yet.
      });
    return () => { isMounted = false; };
  }, [authUser]);

  useEffect(() => {
    let isMounted = true;
    if (!authUser || activeTab !== 'Services') return () => { isMounted = false; };
    setServiceBookingsLoading(true);
    authenticatedApiFetch('/api/service-bookings')
      .then((result) => {
        if (isMounted && Array.isArray(result.bookings)) setServiceBookings(result.bookings);
      })
      .catch((error) => {
        if (isMounted) Alert.alert('Your bookings could not be loaded', error.message || 'Please try again.');
      })
      .finally(() => { if (isMounted) setServiceBookingsLoading(false); });
    return () => { isMounted = false; };
  }, [authUser, activeTab]);

  useEffect(() => {
    let isMounted = true;
    if (!adminAccess || activeTab !== 'Admin') return () => { isMounted = false; };
    const loadAdminOrders = async () => {
      setAdminOrdersLoading(true);
      try {
        const result = await authenticatedApiFetch('/api/admin/orders');
        if (isMounted && Array.isArray(result.orders)) setAdminOrders(result.orders);
      } catch (error) {
        if (isMounted) Alert.alert('Admin orders unavailable', error.message || 'Please try again.');
      } finally {
        if (isMounted) setAdminOrdersLoading(false);
      }
    };
    loadAdminOrders();
    authenticatedApiFetch('/api/admin/service-bookings')
      .then((result) => {
        if (isMounted && Array.isArray(result.bookings)) setAdminBookings(result.bookings);
      })
      .catch((error) => {
        if (isMounted) Alert.alert('Service bookings unavailable', error.message || 'Please try again.');
      });
    authenticatedApiFetch('/api/admin/flowers')
      .then((result) => {
        if (isMounted && Array.isArray(result.flowers)) setAdminFlowers(result.flowers);
      })
      .catch((error) => {
        if (isMounted) Alert.alert('Flower catalogue unavailable', error.message || 'Please try again.');
      });
    return () => { isMounted = false; };
  }, [adminAccess, activeTab]);

  const startNewAdminFlower = () => {
    setAdminEditingFlowerId(null);
    setAdminFlowerForm({
      id: '', name: '', subtitle: '', category: 'Outdoor', scientificName: '',
      description: '', sunlight: '', watering: '', care: '', image: '',
    });
    setAdminFlowerFormVisible(true);
  };

  const editAdminFlower = (flower) => {
    setAdminEditingFlowerId(flower.id);
    setAdminFlowerForm({
      id: flower.id, name: flower.name || '', subtitle: flower.subtitle || '',
      category: flower.category || 'Outdoor', scientificName: flower.scientificName || '',
      description: flower.description || '', sunlight: flower.sunlight || '',
      watering: flower.watering || '', care: flower.care || '', image: flower.image || '',
    });
    setAdminFlowerFormVisible(true);
  };

  const saveAdminFlower = async () => {
    const payload = { ...adminFlowerForm };
    if (!payload.name.trim() || !payload.id.trim()) {
      Alert.alert('Flower details needed', 'Please enter a flower ID and name.');
      return;
    }
    setAdminSavingFlower(true);
    try {
      const route = adminEditingFlowerId
        ? '/api/admin/flowers/' + encodeURIComponent(adminEditingFlowerId)
        : '/api/admin/flowers';
      const result = await authenticatedApiFetch(route, {
        method: adminEditingFlowerId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!result.flower) throw new Error('The flower could not be saved.');
      setAdminFlowers((current) => {
        const withoutOld = current.filter((item) => item.id !== result.flower.id);
        return [...withoutOld, result.flower].sort((x, y) => x.name.localeCompare(y.name));
      });
      setCatalogueFlowers((current) => {
        const withoutOld = current.filter((item) => item.id !== result.flower.id);
        return [...withoutOld, result.flower].sort((x, y) => x.name.localeCompare(y.name));
      });
      setAdminFlowerFormVisible(false);
      Alert.alert('Saved 🌸', 'The flower catalogue has been updated.');
    } catch (error) {
      Alert.alert('Could not save flower', error.message || 'Please try again.');
    } finally {
      setAdminSavingFlower(false);
    }
  };

  const removeAdminFlower = (flower) => {
    Alert.alert('Remove flower?', 'This hides ' + flower.name + ' from the customer catalogue. Existing order records are kept.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: async () => {
        try {
          await authenticatedApiFetch('/api/admin/flowers/' + encodeURIComponent(flower.id), { method: 'DELETE' });
          setAdminFlowers((current) => current.map((item) => item.id === flower.id ? { ...item, active: false } : item));
          setCatalogueFlowers((current) => current.filter((item) => item.id !== flower.id));
        } catch (error) {
          Alert.alert('Could not remove flower', error.message || 'Please try again.');
        }
      }},
    ]);
  };

  const updateAdminOrderStatus = async (orderNumber, status) => {
    setAdminSavingOrderId(orderNumber);
    try {
      await authenticatedApiFetch('/api/admin/orders/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber, status }),
      });
      setAdminOrders((current) => current.map((order) =>
        order.id === orderNumber ? { ...order, status } : order
      ));
    } catch (error) {
      Alert.alert('Could not update order', error.message || 'Please try again.');
    } finally {
      setAdminSavingOrderId(null);
    }
  };

  useEffect(() => {
    let isMounted = true;
    if (!authUser || activeTab !== 'Orders') return () => { isMounted = false; };
    const loadOrders = async () => {
      setOrdersLoading(true);
      try {
        const result = await authenticatedApiFetch('/api/orders');
        if (isMounted && Array.isArray(result.orders)) setOrders(result.orders);
      } catch (error) {
        if (isMounted) {
          Alert.alert('Orders unavailable', error.message || 'Your saved orders could not be loaded.');
        }
      } finally {
        if (isMounted) setOrdersLoading(false);
      }
    };
    loadOrders();
    return () => { isMounted = false; };
  }, [authUser, activeTab]);

  useEffect(() => {
    let isMounted = true;
    const loadSavedFavorites = async () => {
      try {
        const [storedFavorites, storedHistory, storedReminders] = await Promise.all([
          AsyncStorage.getItem('bloomspace:favorites:v1'),
          AsyncStorage.getItem('bloomspace:identification-history:v1'),
          AsyncStorage.getItem('bloomspace:care-reminders:v1'),
        ]);
        if (isMounted && storedFavorites) {
          const parsedFavorites = JSON.parse(storedFavorites);
          if (Array.isArray(parsedFavorites)) {
            const validFavorites = parsedFavorites.filter((id) =>
              flowers.some((flower) => flower.id === id)
            );
            setFavorites(validFavorites);
          }
        }
        if (isMounted && storedHistory) {
          const parsedHistory = JSON.parse(storedHistory);
          if (Array.isArray(parsedHistory)) {
            setIdentificationHistory(parsedHistory.slice(0, 20));
          }
        }
        if (isMounted && storedReminders) {
          const parsedReminders = JSON.parse(storedReminders);
          if (Array.isArray(parsedReminders)) {
            setCareReminders(parsedReminders.filter((item) =>
              item && item.id && flowers.some((flower) => flower.id === item.flowerId)
            ));
          }
        }
      } catch (error) {
        console.warn('Could not load saved BloomSpace favorites:', error);
      } finally {
        if (isMounted) {
          setFavoritesLoaded(true);
          setHistoryLoaded(true);
          setRemindersLoaded(true);
        }
      }
    };

    loadSavedFavorites();
    loadWeather();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!favoritesLoaded) return;
    AsyncStorage.setItem('bloomspace:favorites:v1', JSON.stringify(favorites))
      .catch((error) => console.warn('Could not save BloomSpace favorites:', error));
  }, [favorites, favoritesLoaded]);

  useEffect(() => {
    if (!historyLoaded) return;
    AsyncStorage.setItem('bloomspace:identification-history:v1', JSON.stringify(identificationHistory))
      .catch((error) => console.warn('Could not save BloomSpace identification history:', error));
  }, [identificationHistory, historyLoaded]);

  useEffect(() => {
    if (!remindersLoaded) return;
    AsyncStorage.setItem('bloomspace:care-reminders:v1', JSON.stringify(careReminders))
      .catch((error) => console.warn('Could not save BloomSpace care reminders:', error));
  }, [careReminders, remindersLoaded]);

  useEffect(() => {
    if (!identificationResult || !selectedImage || !historyLoaded) return;
    const firstMatch = (identificationResult.results || [])[0];
    const species = firstMatch?.species || {};
    const commonName = (species.commonNames || [])[0] || 'Unknown flower';
    const scientificName = species.scientificNameWithoutAuthor || species.scientificName || identificationResult.bestMatch || 'Unknown species';
    const entry = {
      id: String(Date.now()),
      image: selectedImage,
      commonName,
      scientificName,
      score: firstMatch?.score || 0,
      createdAt: new Date().toISOString(),
    };
    setIdentificationHistory((current) => [entry, ...current].slice(0, 20));
  }, [identificationResult, selectedImage, historyLoaded]);

  const chooseImage = async (source) => {
    try {
      let result;
      if (source === 'camera') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          Alert.alert('Camera permission needed', 'Please allow camera access in your device settings to take a flower photo.');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.9,
        });
      } else {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
          Alert.alert('Photo permission needed', 'Please allow photo library access to choose a flower image.');
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.9,
        });
      }

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedImage(result.assets[0].uri);
        setIdentificationResult(null);
        setIdentificationError('');
      }
    } catch (error) {
      Alert.alert('Something went wrong', 'We could not open your camera or photo library. Please try again.');
    }
  };

  const identifyFlower = async () => {
    if (!selectedImage) {
      setIdentificationError('Please take or choose a flower photo first.');
      return;
    }
    if (!API_BASE_URL) {
      setIdentificationError('The BloomSpace AI service is not connected yet. The backend URL must be added to the app environment.');
      return;
    }

    setIdentifyLoading(true);
    setIdentificationError('');
    setIdentificationResult(null);

    try {
      const extension = selectedImage.split('.').pop().split('?')[0].toLowerCase();
      const mimeType = extension === 'png' ? 'image/png' : 'image/jpeg';
      const formData = new FormData();
      formData.append('image', {
        uri: selectedImage,
        name: extension === 'png' ? 'flower-photo.png' : 'flower-photo.jpg',
        type: mimeType,
      });

      const baseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
      const cookie = await authClient.getCookie();
      if (!cookie) {
        throw new Error('Please sign in again before identifying a flower.');
      }
      const response = await fetch(baseUrl + '/api/identify', {
        method: 'POST',
        headers: { Cookie: cookie },
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Flower identification failed. Please try again.');
      }
      setIdentificationResult(data);
    } catch (error) {
      setIdentificationError(error.message || 'Could not identify this flower. Please try again.');
    } finally {
      setIdentifyLoading(false);
    }
  };

  const renderIdentificationResult = () => {
    if (identifyLoading) {
      return (
        <View style={styles.aiResultCard}>
          <Text style={styles.aiResultTitle}>🌿  Looking at your flower...</Text>
          <Text style={styles.aiResultText}>BloomSpace AI is comparing your photo with plant species.</Text>
        </View>
      );
    }
    if (identificationError) {
      return (
        <View style={styles.aiErrorCard}>
          <Text style={styles.aiErrorText}>{identificationError}</Text>
        </View>
      );
    }
    if (!identificationResult) return null;

    const topResults = (identificationResult.results || []).slice(0, 3);
    return (
      <View style={styles.aiResultCard}>
        <Text style={styles.aiResultEyebrow}>AI IDENTIFICATION</Text>
        <Text style={styles.aiResultTitle}>Possible flower match</Text>
        {topResults.length ? topResults.map((item, index) => {
          const species = item.species || {};
          const commonName = (species.commonNames || [])[0] || 'Common name unavailable';
          const scientificName = species.scientificNameWithoutAuthor || species.scientificName || identificationResult.bestMatch || 'Unknown species';
          return (
            <View key={scientificName + index} style={styles.aiSpeciesRow}>
              <View style={styles.aiSpeciesCopy}>
                <Text style={styles.aiSpeciesName}>{commonName}</Text>
                <Text style={styles.aiSpeciesScientific}>{scientificName}</Text>
              </View>
              <Text style={styles.aiConfidence}>{Math.round((item.score || 0) * 100)}%</Text>
            </View>
          );
        }) : (
          <Text style={styles.aiResultText}>No likely species were returned. Try a clearer close-up photo.</Text>
        )}
        <Text style={styles.aiDisclaimer}>AI suggestions are estimates. Check the flower details before relying on a match.</Text>
      </View>
    );
  };

  const selectTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'Camera') {
      openIdentify();
    } else if (tab === 'Explore') {
      setSearch('');
      setSelectedCategory('All');
    } else if (tab === 'Home') {
      setSearch('');
      setSelectedCategory('All');
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF0E9" />
      <AllPagesFlowerMotion />
      <ScrollView style={styles.pageScroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === 'Home' ? (
          <View style={styles.homeScene}>
            <View pointerEvents="none" style={styles.homeBotanicalTopLeft}>
              <Text style={styles.homeBranchText}>╲</Text>
              <Text style={styles.homeLeafText}>🌿  🍃</Text>
              <Text style={styles.homePetalText}>🌸</Text>
            </View>
            <View pointerEvents="none" style={styles.homeBotanicalTopRight}>
              <Text style={styles.homeLeafText}>🍃  🌿</Text>
              <Text style={styles.homePetalText}>🌸  ✿</Text>
            </View>
            <View pointerEvents="none" style={styles.homeBotanicalBottomLeft}>
              <Text style={styles.homeLeafText}>🌿</Text>
              <Text style={styles.homePetalText}>✿  🌸</Text>
            </View>
            <View pointerEvents="none" style={styles.homeBotanicalBottomRight}>
              <Text style={styles.homeLeafText}>🍃  🌿</Text>
              <Text style={styles.homePetalText}>🌸</Text>
            </View>
            <View style={styles.homeNewContent}>
              <View style={styles.homeNewHeader}>
                <View style={styles.homeNewBrand}>
                  <View style={styles.homeNewBrandMark}><Text style={styles.homeNewBrandMarkText}>✿</Text></View>
                  <View>
                    <Text style={styles.homeNewBrandName}>BloomSpace</Text>
                    <Text style={styles.homeNewBrandCaption}>FLOWERS • GIFTS • CARE</Text>
                  </View>
                </View>
                <View style={styles.homeNewHeaderActions}>
                  <TouchableOpacity style={styles.homeNewIconButton} onPress={() => setActiveTab('Profile')}>
                    <Text style={styles.homeNewHeaderIcon}>♙</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.homeNewIconButton} onPress={() => setActiveTab('Cart')}>
                    <Text style={styles.homeNewHeaderIcon}>♡</Text>
                    {cartItems.length > 0 ? <View style={styles.homeNewCartDot}/> : null}
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.homeNewWelcome}>
                <Text style={styles.homeNewGreeting}>A LITTLE BLOOM FOR YOUR DAY</Text>
                <Text style={styles.homeNewWelcomeTitle}>Welcome back!</Text>
                <Text style={styles.homeNewWelcomeText}>Find something beautiful to make today bloom.</Text>
              </View>

              <TouchableOpacity activeOpacity={0.9} style={styles.homeNewSearch} onPress={() => setActiveTab('Explore')}>
                <Text style={styles.homeNewSearchIcon}>⌕</Text>
                <Text style={styles.homeNewSearchPlaceholder}>Search flowers, plants, bouquets</Text>
                <Text style={styles.homeNewSearchAction}>↗</Text>
              </TouchableOpacity>

              <View style={styles.homeNewHeroCard}>
                <ImageBackground
                  source={{ uri: 'https://images.unsplash.com/photo-1623406795110-99f1c4325084?auto=format&fit=crop&w=1200&q=85' }}
                  style={styles.homeNewHeroImage}
                  imageStyle={styles.homeNewHeroImageStyle}
                >
                  <View style={styles.homeNewHeroShade}>
                    <Text style={styles.homeNewHeroEyebrow}>A FRESH START, IN FLOWER</Text>
                    <Text style={styles.homeNewHeroTitle}>Fresh blooms for</Text>
                    <Text style={styles.homeNewHeroTitle}>your brightest days</Text>
                    <Text style={styles.homeNewHeroText}>Thoughtful flowers, gathered with care.</Text>
                    <TouchableOpacity style={styles.homeNewHeroButton} onPress={() => setActiveTab('Explore')}>
                      <Text style={styles.homeNewHeroButtonText}>Shop Now  →</Text>
                    </TouchableOpacity>
                  </View>
                </ImageBackground>
              </View>

              <View style={styles.homeNewSectionHeading}>
                <View>
                  <Text style={styles.homeNewSectionTitle}>Shop by occasion</Text>
                  <Text style={styles.homeNewSectionSub}>Flowers for life's special moments</Text>
                </View>
                <TouchableOpacity onPress={() => setActiveTab('Explore')}><Text style={styles.homeNewSeeAll}>See all  ›</Text></TouchableOpacity>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.homeNewOccasionRow}>
                {[
                  ['🎁', 'Birthday', '#FBE2DE'],
                  ['💗', 'Valentine’s', '#F8DDE3'],
                  ['💍', 'Wedding', '#F3E5D9'],
                  ['🎓', 'Graduation', '#E9E9DF'],
                  ['🪴', 'Indoor plants', '#E3EBDD'],
                ].map(([icon, label, color]) => (
                  <TouchableOpacity key={label} style={[styles.homeNewOccasionCard, { backgroundColor: color }]} onPress={() => setActiveTab('Explore')}>
                    <Text style={styles.homeNewOccasionIcon}>{icon}</Text>
                    <Text style={styles.homeNewOccasionLabel}>{label}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.homeNewSectionHeading}>
                <View>
                  <Text style={styles.homeNewSectionTitle}>Bouquets & gifts</Text>
                  <Text style={styles.homeNewSectionSub}>Little details, made with love</Text>
                </View>
                <TouchableOpacity onPress={() => setActiveTab('Explore')}><Text style={styles.homeNewSeeAll}>View all  ›</Text></TouchableOpacity>
              </View>
              <View style={styles.homeNewGiftGrid}>
                {[
                  ['https://images.unsplash.com/photo-1680169246582-05d9e7b65dc3?w=700', 'Custom bouquets', 'Your colours, your way'],
                  ['https://images.unsplash.com/photo-1516065805677-aa38fd876925?w=700', 'Gift packages', 'A little joy, wrapped'],
                ].map(([uri, title, subtitle]) => (
                  <TouchableOpacity key={title} style={styles.homeNewGiftCard} onPress={() => setActiveTab('Explore')}>
                    <Image source={{ uri }} style={styles.homeNewGiftImage}/>
                    <View style={styles.homeNewGiftCopy}>
                      <Text style={styles.homeNewGiftTitle}>{title}</Text>
                      <Text style={styles.homeNewGiftSubtitle}>{subtitle}</Text>
                      <Text style={styles.homeNewGiftLink}>View details  ›</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.homeNewWreathCard} onPress={() => setActiveTab('Explore')}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1588350350703-fddbfc5cfaf6?w=300' }} style={styles.homeNewWreathImage}/>
                <View style={styles.homeNewWreathCopy}>
                  <Text style={styles.homeNewGiftTitle}>Wreaths & keepsakes</Text>
                  <Text style={styles.homeNewGiftSubtitle}>Thoughtful finishing touches</Text>
                </View>
                <Text style={styles.homeNewWreathArrow}>›</Text>
              </TouchableOpacity>

              <View style={styles.homeNewSectionHeading}>
                <View>
                  <Text style={styles.homeNewSectionTitle}>Popular flowers</Text>
                  <Text style={styles.homeNewSectionSub}>Loved for their colour and character</Text>
                </View>
                <TouchableOpacity onPress={() => setActiveTab('Explore')}><Text style={styles.homeNewSeeAll}>Explore  ›</Text></TouchableOpacity>
              </View>
              {visibleFlowers.length === 0 ? (
                <View style={styles.emptyState}><Text style={styles.emptyEmoji}>🌱</Text><Text style={styles.emptyTitle}>No blooms found</Text><Text style={styles.emptyText}>Try another search.</Text></View>
              ) : (
                <View style={styles.homeNewFlowerGrid}>
                  {visibleFlowers.slice(0, 4).map((flower) => {
                    const isFavorite = favorites.includes(flower.id);
                    return (
                      <View key={flower.id} style={styles.homeNewFlowerCard}>
                        <TouchableOpacity activeOpacity={0.9} style={styles.homeNewFlowerImageWrap} onPress={() => openFlowerDetails(flower)}>
                          <Image source={{ uri: flower.image }} style={styles.homeNewFlowerImage}/>
                          <TouchableOpacity style={[styles.homeNewFavoriteButton, isFavorite && styles.homeNewFavoriteActive]} onPress={() => toggleFavorite(flower.id)}>
                            <Text style={styles.homeNewFavoriteText}>{isFavorite ? '♥' : '♡'}</Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.homeNewFlowerCopy} onPress={() => openFlowerDetails(flower)}>
                          <Text style={styles.homeNewFlowerName}>{flower.name}</Text>
                          <Text style={styles.homeNewFlowerSubtitle}>{flower.subtitle}</Text>
                          <Text style={styles.homeNewFlowerLink}>View flower  ›</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.homeNewAddButton} onPress={() => addToCart(flower)}><Text style={styles.homeNewAddButtonText}>＋ Add to basket</Text></TouchableOpacity>
                      </View>
                    );
                  })}
                </View>
              )}

              <View style={styles.homeNewAiCard}>
                <View style={styles.homeNewAiCopy}>
                  <Text style={styles.homeNewAiEyebrow}>SMART BOTANIST</Text>
                  <Text style={styles.homeNewAiTitle}>Curious what’s blooming?</Text>
                  <Text style={styles.homeNewAiText}>Take a photo or upload one to discover a flower’s name and care routine.</Text>
                  <TouchableOpacity style={styles.homeNewAiButton} onPress={openIdentify}><Text style={styles.homeNewAiButtonText}>◎  Identify a flower</Text></TouchableOpacity>
                </View>
                <Text style={styles.homeNewAiArt}>🌸</Text>
              </View>

              <View style={styles.homeNewWeatherCard}>
                <View style={styles.homeNewWeatherIcon}><Text style={styles.homeNewWeatherEmoji}>☀</Text></View>
                <View style={styles.homeNewWeatherCopy}>
                  <Text style={styles.homeNewWeatherEyebrow}>WEATHER & FLOWER CARE</Text>
                  <Text style={styles.homeNewWeatherTitle}>{weather ? Math.round(weather.current.temperature_2m) + '° · ' + getWeatherDescription(weather.current.weather_code) : 'A little care goes a long way'}</Text>
                  <Text style={styles.homeNewWeatherText}>{weather ? getWeatherAdvice(weather.current).message : 'Check your local weather for simple tips to keep your flowers happy.'}</Text>
                  <View style={styles.homeNewWeatherSearch}>
                    <TextInput value={weatherCity} onChangeText={setWeatherCity} placeholder="Enter city or town" placeholderTextColor="#A78A91" style={styles.homeNewWeatherInput} onSubmitEditing={loadWeather}/>
                    <TouchableOpacity onPress={loadWeather} disabled={weatherLoading} style={styles.homeNewWeatherButton}><Text style={styles.homeNewWeatherButtonText}>{weatherLoading ? '...' : 'Check'}</Text></TouchableOpacity>
                  </View>
                  {weatherError ? <Text style={styles.homeNewWeatherError}>{weatherError}</Text> : null}
                </View>
              </View>

              <View style={styles.homeNewSectionHeading}>
                <View>
                  <Text style={styles.homeNewSectionTitle}>Our flower services</Text>
                  <Text style={styles.homeNewSectionSub}>Beautiful arrangements for every space</Text>
                </View>
              </View>
              <View style={styles.homeNewServicesGrid}>
                {[
                  ['💐', 'Flower bouquets', 'Made for your special moments'],
                  ['🎓', 'Graduation décor', 'Celebrate every achievement'],
                  ['💍', 'Wedding decorations', 'Make the day unforgettable'],
                  ['🎉', 'Party flower backdrops', 'A beautiful photo setting'],
                  ['🏨', 'Hotel flower supplies', 'Bring beauty to every stay'],
                  ['🌷', 'Special events', 'Floral styling with care'],
                ].map(([icon, title, subtitle], index) => (
                  <TouchableOpacity key={title} style={[styles.homeNewServiceCard, { backgroundColor: index % 3 === 0 ? '#FBE5E0' : index % 3 === 1 ? '#F5E9E5' : '#EAF0E5' }]} onPress={() => setActiveTab('Services')}>
                    <Text style={styles.homeNewServiceIcon}>{icon}</Text>
                    <Text style={styles.homeNewServiceTitle}>{title}</Text>
                    <Text style={styles.homeNewServiceSubtitle}>{subtitle}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.homeNewFooter}>
                <Text style={styles.homeNewFooterFlower}>✿</Text>
                <Text style={styles.homeNewFooterTitle}>A little garden of happiness</Text>
                <Text style={styles.homeNewFooterText}>Fresh flowers, thoughtful gifts and everyday care.</Text>
                <Text style={styles.homeNewFooterBrand}>BloomSpace  •  Let life bloom</Text>
              </View>
            </View>
          </View>
        ) : activeTab === 'Explore' ? (
          <>
            <View style={styles.exploreFigmaHeader}>
              <View>
                <Text style={styles.exploreFigmaEyebrow}>DISCOVER BLOOMSPACE</Text>
                <Text style={styles.exploreFigmaTitle}>Find your perfect bloom</Text>
                <Text style={styles.exploreFigmaSubtitle}>A little beauty for every corner of your world.</Text>
              </View>
              <View style={styles.exploreFigmaMark}><Text style={styles.exploreFigmaMarkText}>✿</Text></View>
            </View>

            <View style={styles.exploreFigmaSearch}>
              <Text style={styles.exploreFigmaSearchIcon}>⌕</Text>
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search flowers by name..."
                placeholderTextColor="#87938B"
                style={styles.exploreFigmaSearchInput}
                returnKeyType="search"
              />
              {search.length > 0 ? (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Text style={styles.exploreFigmaClear}>×</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            <View style={styles.exploreFigmaSectionHeading}>
              <View>
                <Text style={styles.exploreFigmaSectionTitle}>Explore by nature</Text>
                <Text style={styles.exploreFigmaSectionSub}>Choose the kind of flowers you love</Text>
              </View>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.exploreFigmaCategoryRow}>
              {categories.map((category) => {
                const selected = selectedCategory === category.name;
                return (
                  <TouchableOpacity
                    key={category.name}
                    onPress={() => setSelectedCategory(category.name)}
                    style={[styles.exploreFigmaCategory, selected && styles.exploreFigmaCategoryActive]}
                  >
                    <Text style={[styles.exploreFigmaCategoryIcon, selected && styles.exploreFigmaCategoryTextActive]}>{category.icon}</Text>
                    <Text style={[styles.exploreFigmaCategoryText, selected && styles.exploreFigmaCategoryTextActive]}>{category.name}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <View style={styles.exploreFigmaCollectionHeading}>
              <View>
                <Text style={styles.exploreFigmaSectionTitle}>The flower collection</Text>
                <Text style={styles.exploreFigmaSectionSub}>Thoughtfully gathered for you</Text>
              </View>
              <Text style={styles.exploreFigmaCount}>{visibleFlowers.length} BLOOMS</Text>
            </View>

            {visibleFlowers.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>🌱</Text>
                <Text style={styles.emptyTitle}>No blooms found</Text>
                <Text style={styles.emptyText}>Try another flower name or category.</Text>
                <TouchableOpacity
                  style={styles.exploreFigmaReset}
                  onPress={() => { setSearch(''); setSelectedCategory('All'); }}
                >
                  <Text style={styles.exploreFigmaResetText}>View all flowers</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.exploreFigmaGrid}>
                {visibleFlowers.map((flower) => {
                  const isFavorite = favorites.includes(flower.id);
                  return (
                    <View key={flower.id} style={styles.exploreFigmaCard}>
                      <TouchableOpacity
                        activeOpacity={0.9}
                        style={styles.exploreFigmaImageWrap}
                        onPress={() => openFlowerDetails(flower)}
                      >
                        <Image source={{ uri: flower.image }} style={styles.exploreFigmaImage} />
                        <TouchableOpacity
                          style={[styles.exploreFigmaHeart, isFavorite && styles.exploreFigmaHeartActive]}
                          onPress={() => toggleFavorite(flower.id)}
                        >
                          <Text style={[styles.exploreFigmaHeartText, isFavorite && styles.exploreFigmaHeartTextActive]}>
                            {isFavorite ? '♥' : '♡'}
                          </Text>
                        </TouchableOpacity>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => openFlowerDetails(flower)} style={styles.exploreFigmaCardCopy}>
                        <Text style={styles.exploreFigmaCardKicker}>{flower.category.toUpperCase()} FLOWER</Text>
                        <Text style={styles.exploreFigmaFlowerName}>{flower.name}</Text>
                        <Text style={styles.exploreFigmaFlowerSubtitle}>{flower.subtitle}</Text>
                        <Text style={styles.exploreFigmaDiscover}>Discover flower  ›</Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            )}

            <View style={styles.exploreFigmaBotanist}>
              <View style={styles.exploreFigmaBotanistCopy}>
                <Text style={styles.exploreFigmaBotanistEyebrow}>SMART BOTANIST</Text>
                <Text style={styles.exploreFigmaBotanistTitle}>Curious about a flower?</Text>
                <Text style={styles.exploreFigmaBotanistText}>Take a photo and discover its name and care routine.</Text>
                <TouchableOpacity style={styles.exploreFigmaBotanistButton} onPress={openIdentify}>
                  <Text style={styles.exploreFigmaBotanistButtonText}>◎  Identify a flower</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.exploreFigmaBotanistArt}>🌷</Text>
            </View>
            <View style={styles.exploreFigmaFooter}>
              <Text style={styles.exploreFigmaFooterTitle}>Let your little garden grow</Text>
              <Text style={styles.exploreFigmaFooterText}>Discover, learn and care for the flowers you love.</Text>
            </View>
          </>
        ) : activeTab === 'Services' ? (
          <View style={{ backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 30, minHeight: 600 }}>
            <Text style={{ color: '#B17F82', fontSize: 9, letterSpacing: 1.6, fontWeight: '800' }}>BLOOMSPACE FLORAL STUDIO</Text>
            <Text style={{ color: '#714F57', fontSize: 27, fontWeight: '700', fontFamily: 'serif', marginTop: 6 }}>Plan something beautiful</Text>
            <Text style={{ color: '#A18483', fontSize: 10, lineHeight: 16, marginTop: 7, marginBottom: 16 }}>Request a custom bouquet, celebration flowers, a party backdrop or regular hotel floral supplies.</Text>
            <View style={{ backgroundColor: '#FFFBF8', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 15 }}>
              <Text style={{ color: '#76565B', fontSize: 13, fontWeight: '800', marginBottom: 10 }}>Choose your service</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
                {[
                  ['Custom bouquet', '💐'], ['Birthday', '🎂'], ['Graduation', '🎓'],
                  ['Wedding', '💍'], ['Wreath', '🌿'], ['Flower package', '🎁'],
                  ['Party backdrop', '🎉'], ['Hotel flowers', '🏨'], ['Other event', '🌷'],
                ].map(([value, icon]) => (
                  <TouchableOpacity key={value} onPress={() => setBookingForm((current) => ({ ...current, serviceType: value }))}
                    style={{ width: '48%', borderRadius: 11, padding: 10, backgroundColor: bookingForm.serviceType === value ? '#875D64' : '#F8E8E2', borderWidth: 1, borderColor: bookingForm.serviceType === value ? '#875D64' : '#F0DDD6' }}>
                    <Text style={{ fontSize: 17 }}>{icon}</Text>
                    <Text style={{ color: bookingForm.serviceType === value ? '#FFFFFF' : '#875D64', fontSize: 9, fontWeight: '800', marginTop: 5 }}>{value}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={{ color: '#76565B', fontSize: 12, fontWeight: '800', marginTop: 18, marginBottom: 7 }}>Event details</Text>
              {[
                ['eventDate', 'Event date (YYYY-MM-DD)'],
                ['venue', 'Venue / delivery location'],
                ['phone', 'Contact number'],
                ['guestCount', 'Guest count (if applicable)'],
                ['colourTheme', 'Preferred colours / theme'],
                ['note', 'Tell us what you have in mind'],
              ].map(([key, placeholder]) => (
                <TextInput key={key} value={bookingForm[key]} onChangeText={(value) => setBookingForm((current) => ({ ...current, [key]: value }))}
                  placeholder={placeholder} placeholderTextColor="#B99A9A"
                  keyboardType={key === 'guestCount' || key === 'phone' ? 'phone-pad' : 'default'}
                  multiline={key === 'note'} autoCapitalize="sentences"
                  style={{ borderWidth: 1, borderColor: '#EBD8D2', borderRadius: 10, paddingHorizontal: 11, paddingVertical: 11, color: '#76565B', fontSize: 10, marginTop: 8, minHeight: key === 'note' ? 76 : 43, textAlignVertical: 'top', backgroundColor: '#FFFFFF' }} />
              ))}
              <TouchableOpacity onPress={submitServiceBooking} disabled={bookingSubmitting}
                style={{ backgroundColor: '#875D64', borderRadius: 11, paddingVertical: 14, alignItems: 'center', marginTop: 14, opacity: bookingSubmitting ? 0.6 : 1 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '800' }}>{bookingSubmitting ? 'Sending request…' : 'Send booking request  →'}</Text>
              </TouchableOpacity>
              <Text style={{ color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 9 }}>This is a request only. Availability and final pricing will be confirmed by BloomSpace before anything is booked or charged.</Text>
            </View>
            <View style={{ marginTop: 22 }}>
              <Text style={{ color: '#714F57', fontSize: 18, fontWeight: '700', fontFamily: 'serif', marginBottom: 10 }}>My service requests</Text>
              {!authUser ? (
                <TouchableOpacity onPress={() => openAuth('login')} style={{ backgroundColor: '#FFFBF8', borderRadius: 13, padding: 15 }}>
                  <Text style={{ color: '#875D64', fontSize: 10, fontWeight: '800' }}>Sign in to save and view your requests →</Text>
                </TouchableOpacity>
              ) : serviceBookingsLoading ? (
                <Text style={{ color: '#A18483', fontSize: 10 }}>Loading your requests…</Text>
              ) : serviceBookings.length === 0 ? (
                <Text style={{ color: '#A18483', fontSize: 10 }}>Your service requests will appear here.</Text>
              ) : serviceBookings.map((booking) => (
                <View key={booking.id} style={{ backgroundColor: '#FFFBF8', borderRadius: 13, padding: 13, marginBottom: 9, borderWidth: 1, borderColor: '#F0DDD6' }}>
                  <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>{booking.serviceType} · {booking.id}</Text>
                  <Text style={{ color: '#A18483', fontSize: 9, marginTop: 5 }}>{booking.eventDate} · {booking.venue}</Text>
                  <Text style={{ color: '#A66F78', fontSize: 9, fontWeight: '800', marginTop: 6 }}>{booking.status}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : activeTab === 'Cart' ? (
          <View style={styles.cartScene}>
            <View pointerEvents="none" style={styles.cartBotanicalTopLeft}><Text style={styles.cartBranch}>╲</Text><Text style={styles.cartLeaf}>🌿 🍃</Text><Text style={styles.cartPetal}>🌸</Text></View>
            <View pointerEvents="none" style={styles.cartBotanicalTopRight}><Text style={styles.cartLeaf}>🍃 🌿</Text><Text style={styles.cartPetal}>✿ 🌸</Text></View>
            <View pointerEvents="none" style={styles.cartBotanicalBottomLeft}><Text style={styles.cartLeaf}>🌿</Text><Text style={styles.cartPetal}>✿ 🌸</Text></View>
            <View pointerEvents="none" style={styles.cartBotanicalBottomRight}><Text style={styles.cartLeaf}>🍃 🌿</Text><Text style={styles.cartPetal}>🌸</Text></View>
            <View style={styles.cartContent}>
              <View style={styles.cartBrandRow}><View style={styles.cartBrandMark}><Text style={styles.cartBrandMarkText}>✿</Text></View><Text style={styles.cartBrandName}>BloomSpace</Text></View>
              <View style={styles.cartIntro}>
                <Text style={styles.cartEyebrow}>YOUR LITTLE COLLECTION</Text>
                <Text style={styles.cartTitle}>Your flower cart</Text>
                <Text style={styles.cartSubtitle}>A few lovely things, gathered for you.</Text>
              </View>
              {cartItems.length === 0 ? (
                <View style={styles.cartEmptyCard}>
                  <Text style={styles.cartEmptyFlower}>🧺</Text>
                  <Text style={styles.cartEmptyTitle}>Your cart is waiting</Text>
                  <Text style={styles.cartEmptyText}>Explore the collection and add flowers you love.</Text>
                  <TouchableOpacity style={styles.cartCheckoutButton} onPress={() => setActiveTab('Explore')}><Text style={styles.cartCheckoutButtonText}>Explore flowers  →</Text></TouchableOpacity>
                </View>
              ) : (
                <>
                  <View style={styles.cartItemsCard}>
                    {cartItems.map((item, index) => (
                      <View key={item.id} style={[styles.cartProductRow, index > 0 && styles.cartProductBorder]}>
                        <TouchableOpacity activeOpacity={0.9} onPress={() => openFlowerDetails(item)}><Image source={{ uri: item.image }} style={styles.cartProductImage}/></TouchableOpacity>
                        <View style={styles.cartProductCopy}>
                          <Text style={styles.cartProductName}>{item.name}</Text>
                          <Text style={styles.cartProductScientific}>{item.scientificName}</Text>
                          <Text style={styles.cartProductPrice}>Price confirmed at checkout</Text>
                          <View style={styles.cartQuantityControls}>
                            <TouchableOpacity style={styles.cartQuantityButton} onPress={() => updateCartQuantity(item.id, -1)}><Text style={styles.cartQuantityButtonText}>−</Text></TouchableOpacity>
                            <Text style={styles.cartQuantityValue}>{item.quantity}</Text>
                            <TouchableOpacity style={styles.cartQuantityButton} onPress={() => updateCartQuantity(item.id, 1)}><Text style={styles.cartQuantityButtonText}>＋</Text></TouchableOpacity>
                          </View>
                        </View>
                        <TouchableOpacity style={styles.cartRemoveButton} onPress={() => updateCartQuantity(item.id, -item.quantity)}><Text style={styles.cartRemoveText}>×</Text></TouchableOpacity>
                      </View>
                    ))}
                  </View>
                  <View style={styles.cartSummaryCard}>
                    <Text style={styles.cartSummaryTitle}>Order summary</Text>
                    <View style={styles.cartSummaryRow}><Text style={styles.cartSummaryLabel}>Subtotal</Text><Text style={styles.cartSummaryValue}>Quote pending</Text></View>
                    <View style={styles.cartSummaryRow}><Text style={styles.cartSummaryLabel}>Delivery</Text><Text style={styles.cartSummaryValue}>Calculated at checkout</Text></View>
                    <View style={styles.cartSummaryDivider}/>
                    <View style={styles.cartSummaryRow}><Text style={styles.cartTotalLabel}>Total</Text><Text style={styles.cartTotalValue}>To be confirmed</Text></View>
                  </View>
                  <View style={styles.cartPromoRow}>
                    <View style={styles.cartPromoInput}><Text style={styles.cartPromoPlaceholder}>Gift or promo code</Text></View>
                    <TouchableOpacity style={styles.cartPromoButton} onPress={() => Alert.alert('Promo codes', 'Promo code support will be available after the checkout system is connected.')}><Text style={styles.cartPromoButtonText}>Apply</Text></TouchableOpacity>
                  </View>
                  <View style={styles.cartCareNote}><Text style={styles.cartCareIcon}>✿</Text><Text style={styles.cartCareText}>Every stem gets a little extra care.</Text></View>
                  <TouchableOpacity style={styles.cartCheckoutButton} onPress={() => setActiveTab('Checkout')}><Text style={styles.cartCheckoutButtonText}>Continue to checkout  →</Text></TouchableOpacity>
                </>
              )}
            </View>
          </View>
        ) : activeTab === 'Checkout' ? (
          <View style={styles.checkoutScene}>
            <View pointerEvents="none" style={styles.checkoutBotanicalTop}><Text style={styles.checkoutBotanicalLeaf}>🌿 🍃</Text><Text style={styles.checkoutBotanicalPetal}>🌸</Text></View>
            <View pointerEvents="none" style={styles.checkoutBotanicalBottom}><Text style={styles.checkoutBotanicalLeaf}>🍃 🌿</Text><Text style={styles.checkoutBotanicalPetal}>✿</Text></View>
            <View style={styles.checkoutContent}>
              <View style={styles.checkoutHeader}>
                <TouchableOpacity style={styles.checkoutBack} onPress={() => setActiveTab('Cart')}><Text style={styles.checkoutBackText}>‹</Text></TouchableOpacity>
                <Text style={styles.checkoutHeaderTitle}>Checkout</Text>
                <View style={styles.checkoutCount}><Text style={styles.checkoutCountText}>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</Text></View>
              </View>
              <Text style={styles.checkoutEyebrow}>ONE STEP CLOSER TO BLOOMING</Text>
              <Text style={styles.checkoutMainTitle}>Complete your order</Text>
              <Text style={styles.checkoutSubTitle}>Review your flowers and tell us where to deliver them.</Text>

              <View style={styles.checkoutItemsCard}>
                <Text style={styles.checkoutCardTitle}>Your flowers</Text>
                {cartItems.length === 0 ? (
                  <Text style={styles.checkoutMuted}>Your cart is empty. Add some flowers before checkout.</Text>
                ) : cartItems.map((item, index) => (
                  <View key={item.id} style={[styles.checkoutItemRow, index > 0 && styles.checkoutItemBorder]}>
                    <Image source={{ uri: item.image }} style={styles.checkoutItemImage} />
                    <View style={styles.checkoutItemCopy}>
                      <Text style={styles.checkoutItemName}>{item.name}</Text>
                      <Text style={styles.checkoutItemMeta}>{item.scientificName || 'Fresh ornamental flower'}</Text>
                      <Text style={styles.checkoutItemMeta}>Quantity: {item.quantity}</Text>
                    </View>
                    <Text style={styles.checkoutItemArrow}>›</Text>
                  </View>
                ))}
              </View>

              <View style={styles.checkoutFormCard}>
                <View style={styles.checkoutTitleRow}><View style={{flex:1}}><Text style={styles.checkoutCardTitle}>Shipping address</Text><Text style={styles.checkoutMuted}>Where should we send your blooms?</Text></View><Text style={styles.checkoutTitleIcon}>⌖</Text></View>
                <Text style={styles.checkoutFieldLabel}>Delivery address</Text>
                <TextInput value={checkoutAddress} onChangeText={setCheckoutAddress} placeholder="House number, street, town" placeholderTextColor="#B69A98" style={styles.checkoutNewInput} multiline />
                <Text style={styles.checkoutFieldLabel}>Contact number</Text>
                <TextInput value={checkoutPhone} onChangeText={setCheckoutPhone} placeholder="Your phone number" placeholderTextColor="#B69A98" style={styles.checkoutNewInput} keyboardType="phone-pad" />
              </View>

              <View style={styles.checkoutFormCard}>
                <Text style={styles.checkoutCardTitle}>Delivery option</Text>
                <Text style={styles.checkoutMuted}>Choose how you would like to receive your flowers.</Text>
                {['Home delivery', 'Arrange collection'].map((option) => (
                  <TouchableOpacity key={option} style={[styles.checkoutNewOption, deliveryMethod === option && styles.checkoutNewOptionSelected]} onPress={() => setDeliveryMethod(option)}>
                    <Text style={styles.checkoutNewOptionIcon}>{option === 'Home delivery' ? '🚚' : '🌷'}</Text>
                    <Text style={styles.checkoutNewOptionText}>{option}</Text>
                    <Text style={styles.checkoutNewRadio}>{deliveryMethod === option ? '●' : '○'}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.checkoutFormCard}>
                <View style={styles.checkoutTitleRow}><View style={{flex:1}}><Text style={styles.checkoutCardTitle}>Payment preference</Text><Text style={styles.checkoutMuted}>Choose your preferred payment method.</Text></View><Text style={styles.checkoutTitleIcon}>♧</Text></View>
                {['Cash on delivery', 'Bank transfer'].map((option) => (
                  <TouchableOpacity key={option} style={[styles.checkoutNewOption, paymentMethod === option && styles.checkoutNewOptionSelected]} onPress={() => setPaymentMethod(option)}>
                    <Text style={styles.checkoutNewOptionIcon}>{option === 'Cash on delivery' ? '💵' : '🏦'}</Text>
                    <Text style={styles.checkoutNewOptionText}>{option}</Text>
                    <Text style={styles.checkoutNewRadio}>{paymentMethod === option ? '●' : '○'}</Text>
                  </TouchableOpacity>
                ))}
                <Text style={styles.checkoutPaymentNote}>No payment is collected in the app at this stage. BloomSpace will share payment instructions after confirming your order.</Text>
              </View>

              <View style={styles.checkoutFormCard}>
                <Text style={styles.checkoutCardTitle}>Special instructions</Text>
                <Text style={styles.checkoutMuted}>Optional · Tell us about colours, occasion or delivery notes.</Text>
                <TextInput value={checkoutNote} onChangeText={setCheckoutNote} placeholder="Write your note here..." placeholderTextColor="#B69A98" style={[styles.checkoutNewInput, styles.checkoutNewNote]} multiline />
              </View>

              <View style={styles.checkoutSummaryCard}>
                <Text style={styles.checkoutCardTitle}>Order summary</Text>
                <View style={styles.checkoutSummaryRow}><Text style={styles.checkoutMuted}>Flower items</Text><Text style={styles.checkoutSummaryValue}>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</Text></View>
                <View style={styles.checkoutSummaryDivider} />
                <View style={styles.checkoutSummaryRow}><Text style={styles.checkoutSummaryTotal}>Total</Text><Text style={styles.checkoutSummaryPending}>Price to be confirmed</Text></View>
                <Text style={styles.checkoutPaymentNote}>Final prices, availability and delivery details will be confirmed by BloomSpace.</Text>
              </View>
              <TouchableOpacity style={[styles.checkoutPlaceOrder, cartItems.length === 0 && styles.checkoutPlaceOrderDisabled]} onPress={submitOrderRequest} disabled={cartItems.length === 0}>
                <Text style={styles.checkoutPlaceOrderText}>Send order request  →</Text>
              </TouchableOpacity>
              <View style={styles.checkoutSecure}><Text style={styles.checkoutSecureIcon}>✿</Text><Text style={styles.checkoutSecureText}>Your details are handled with care.</Text></View>
              <TouchableOpacity style={styles.backToCartButton} onPress={() => setActiveTab('Cart')}><Text style={styles.backToCartText}>Back to basket</Text></TouchableOpacity>
            </View>
          </View>
        ) : activeTab === 'Orders' ? (
          <View style={{ backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 24, minHeight: 560 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 }}>
              <View>
                <Text style={{ color: '#714F57', fontSize: 19, fontFamily: 'serif', fontStyle: 'italic' }}>BloomSpace</Text>
                <Text style={{ color: '#A18483', fontSize: 8, letterSpacing: 1.2, marginTop: 3 }}>FLOWERS WITH LOVE</Text>
              </View>
              <View style={{ width: 38, height: 38, borderRadius: 20, backgroundColor: '#F9DCD5', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#A66F78', fontSize: 18 }}>✿</Text>
              </View>
            </View>

            <View style={{ marginBottom: 17 }}>
              <Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '800', letterSpacing: 1.5, marginBottom: 8 }}>YOUR BLOOMSPACE ORDERS</Text>
              <Text style={{ color: '#714F57', fontSize: 27, lineHeight: 34, fontWeight: '700', fontFamily: 'serif' }}>
                Your blooms, every step of the way
              </Text>
              <Text style={{ color: '#A18483', fontSize: 10, lineHeight: 16, marginTop: 7 }}>
                Check the latest status of your flower order requests.
              </Text>
            </View>

            {ordersLoading && orders.length === 0 ? (
              <View style={{ backgroundColor: 'rgba(255,251,248,0.95)', borderRadius: 17, padding: 24, alignItems: 'center' }}>
                <Text style={{ color: '#76565B', fontSize: 11 }}>Loading your saved orders…</Text>
              </View>
            ) : orders.length === 0 ? (
              <View style={{ backgroundColor: 'rgba(255,251,248,0.95)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 24, alignItems: 'center', marginTop: 8 }}>
                <Text style={{ fontSize: 42, marginBottom: 10 }}>📦</Text>
                <Text style={{ color: '#76565B', fontSize: 17, fontWeight: '700', fontFamily: 'serif' }}>No orders yet</Text>
                <Text style={{ color: '#A18483', fontSize: 10, textAlign: 'center', lineHeight: 16, marginTop: 7 }}>
                  Your submitted order requests will appear here. Choose your favourite blooms to get started.
                </Text>
                <TouchableOpacity style={{ backgroundColor: '#875D64', borderRadius: 11, paddingHorizontal: 18, paddingVertical: 12, marginTop: 17 }} onPress={() => setActiveTab('Explore')}>
                  <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '800' }}>Explore flowers  →</Text>
                </TouchableOpacity>
              </View>
            ) : orders.map((order) => (
              <View key={order.id} style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 15, marginBottom: 15 }}>
                <View style={{ marginBottom: 15 }}>
                  <View style={{ alignSelf: 'flex-start', backgroundColor: '#F8E5DF', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6, marginBottom: 10 }}>
                    <Text style={{ color: '#95656B', fontSize: 8, fontWeight: '800' }}>{'●  ' + (order.status || 'REQUEST RECEIVED').toUpperCase()}</Text>
                  </View>
                  <Text style={{ color: '#76565B', fontSize: 17, fontWeight: '700', fontFamily: 'serif' }}>Your order request is with us</Text>
                  <Text style={{ color: '#A18483', fontSize: 9, marginTop: 5 }}>Order {order.id}  ·  {new Date(order.createdAt).toLocaleDateString()}</Text>
                </View>

                <View style={{ borderTopWidth: 1, borderTopColor: '#F1E4DE', paddingTop: 14, paddingBottom: 5 }}>
                  <Text style={{ color: '#76565B', fontSize: 13, fontWeight: '800', marginBottom: 13 }}>A little journey to you</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                    <View style={{ width: 29, height: 29, borderRadius: 16, backgroundColor: '#875D64', alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#FFFFFF', fontSize: 13 }}>✓</Text></View>
                    <View style={{ flex: 1, paddingTop: 2 }}>
                      <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>Request received</Text>
                      <Text style={{ color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 3 }}>Your order details have been saved.</Text>
                    </View>
                    <Text style={{ color: '#B17F82', fontSize: 8 }}>Done</Text>
                  </View>
                  <View style={{ marginLeft: 14, height: 17, borderLeftWidth: 2, borderLeftColor: '#E8C9C5' }} />
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                    <View style={{ width: 29, height: 29, borderRadius: 16, borderWidth: 1.5, borderColor: '#D9B8B5', backgroundColor: '#FFF8F4', alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#B17F82', fontSize: 12 }}>2</Text></View>
                    <View style={{ flex: 1, paddingTop: 2 }}>
                      <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '700' }}>Availability and price confirmation</Text>
                      <Text style={{ color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 3 }}>Pending confirmation by BloomSpace.</Text>
                    </View>
                    <Text style={{ color: '#A18483', fontSize: 8 }}>Pending</Text>
                  </View>
                  <View style={{ marginLeft: 14, height: 17, borderLeftWidth: 2, borderLeftColor: '#E8C9C5' }} />
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                    <View style={{ width: 29, height: 29, borderRadius: 16, borderWidth: 1.5, borderColor: '#D9B8B5', backgroundColor: '#FFF8F4', alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#B17F82', fontSize: 12 }}>3</Text></View>
                    <View style={{ flex: 1, paddingTop: 2 }}>
                      <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '700' }}>Preparation and delivery</Text>
                      <Text style={{ color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 3 }}>Starts after the order is confirmed.</Text>
                    </View>
                    <Text style={{ color: '#A18483', fontSize: 8 }}>Pending</Text>
                  </View>
                </View>

                <View style={{ borderTopWidth: 1, borderTopColor: '#F1E4DE', marginTop: 14, paddingTop: 13 }}>
                  <Text style={{ color: '#76565B', fontSize: 12, fontWeight: '800', marginBottom: 10 }}>Your flowers</Text>
                  {order.items.map((item) => (
                    <View key={item.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <Image source={{ uri: item.image }} style={{ width: 54, height: 54, borderRadius: 9, backgroundColor: '#F3DED7' }} />
                      <View style={{ flex: 1 }}>
                        <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>{item.name}</Text>
                        <Text style={{ color: '#A18483', fontSize: 8, marginTop: 4 }}>Quantity: {item.quantity}</Text>
                      </View>
                      <Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '700' }}>Quote pending</Text>
                    </View>
                  ))}
                </View>

                <View style={{ backgroundColor: '#FFF5F0', borderRadius: 12, padding: 12, marginTop: 3 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 7 }}>
                    <Text style={{ fontSize: 15, marginRight: 8 }}>📍</Text>
                    <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>Delivery details</Text>
                  </View>
                  <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15 }}>{order.deliveryMethod}</Text>
                  <Text style={{ color: '#76565B', fontSize: 9, lineHeight: 15 }}>{order.address}</Text>
                  <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15 }}>Contact: {order.phone}</Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 13 }}>
                  <Text style={{ color: '#A18483', fontSize: 9 }}>Payment preference</Text>
                  <Text style={{ color: '#76565B', fontSize: 9, fontWeight: '700', flexShrink: 1, textAlign: 'right' }}>{order.paymentMethod}</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                  <Text style={{ color: '#A18483', fontSize: 9 }}>Order total</Text>
                  <Text style={{ color: '#B17F82', fontSize: 9, fontWeight: '800' }}>Price to be confirmed</Text>
                </View>
                {order.note ? <Text style={{ color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 10 }}>Note: {order.note}</Text> : null}
                <Text style={{ color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 13 }}>
                  This order request is saved securely in your BloomSpace account. Live delivery updates will be added to the order management system.
                </Text>
              </View>
            ))}
          </View>
        ) : activeTab === 'Admin' && adminAccess ? (
          <View style={{ backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 28, minHeight: 560 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: '#B17F82', fontSize: 8, letterSpacing: 1.5, fontWeight: '800' }}>BLOOMSPACE MANAGEMENT</Text>
                <Text style={{ color: '#714F57', fontSize: 27, fontWeight: '700', fontFamily: 'serif', marginTop: 5 }}>Order dashboard</Text>
              </View>
              <TouchableOpacity onPress={() => setActiveTab('Profile')} style={{ backgroundColor: '#F9DCD5', borderRadius: 12, paddingHorizontal: 13, paddingVertical: 10 }}>
                <Text style={{ color: '#95656B', fontSize: 10, fontWeight: '800' }}>My space</Text>
              </TouchableOpacity>
            </View>
            <Text style={{ color: '#A18483', fontSize: 10, lineHeight: 16, marginBottom: 15 }}>Review customer requests and update each order as it moves forward.</Text>
            <View style={{ backgroundColor: '#FFFBF8', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginBottom: 13 }}>
              <Text style={{ color: '#714F57', fontSize: 18, fontWeight: '700', fontFamily: 'serif' }}>Floral service requests</Text>
              <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 4, marginBottom: 10 }}>Review event, bouquet and hotel supply enquiries, then update their progress.</Text>
              {adminBookings.length === 0 ? <Text style={{ color: '#A18483', fontSize: 9 }}>No service requests yet.</Text> : adminBookings.map((booking) => (
                <View key={booking.id} style={{ borderTopWidth: 1, borderTopColor: '#F1E4DE', paddingTop: 10, marginTop: 7 }}>
                  <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>{booking.serviceType} · {booking.id}</Text>
                  <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 4 }}>{booking.eventDate} · {booking.venue}</Text>
                  <Text style={{ color: '#A18483', fontSize: 9 }}>Phone: {booking.phone} · Guests: {booking.guestCount}</Text>
                  {booking.colourTheme ? <Text style={{ color: '#A18483', fontSize: 9 }}>Theme: {booking.colourTheme}</Text> : null}
                  {booking.note ? <Text style={{ color: '#A18483', fontSize: 9, marginTop: 3 }}>Note: {booking.note}</Text> : null}
                  <Text style={{ color: '#A66F78', fontSize: 9, fontWeight: '800', marginTop: 6 }}>STATUS: {booking.status}</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 7 }}>
                    {['Contacting customer', 'Quote sent', 'Confirmed', 'Preparing', 'Completed', 'Cancelled'].map((status) => (
                      <TouchableOpacity key={status} disabled={adminSavingBookingId === booking.id || booking.status === status}
                        onPress={() => updateAdminBookingStatus(booking.id, status)}
                        style={{ borderRadius: 8, paddingHorizontal: 8, paddingVertical: 7, backgroundColor: booking.status === status ? '#E7D8D2' : '#F8E5DF', opacity: adminSavingBookingId === booking.id ? 0.5 : 1 }}>
                        <Text style={{ color: '#95656B', fontSize: 7, fontWeight: '800' }}>{status}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ))}
            </View>

            <View style={{ backgroundColor: '#FFFBF8', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginTop: 12 }}>
              <Text style={{ color: '#714F57', fontSize: 18, fontWeight: '700', fontFamily: 'serif' }}>Flower catalogue</Text>
              <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 4, marginBottom: 12 }}>Add new flowers, update their care details, or hide flowers from customers.</Text>
              <TouchableOpacity onPress={startNewAdminFlower} style={{ backgroundColor: '#875D64', borderRadius: 10, paddingVertical: 12, alignItems: 'center', marginBottom: 12 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '800' }}>＋  Add a flower</Text>
              </TouchableOpacity>
              {adminFlowerFormVisible ? (
                <View style={{ borderTopWidth: 1, borderTopColor: '#F1E4DE', paddingTop: 12, marginBottom: 14 }}>
                  <Text style={{ color: '#76565B', fontSize: 12, fontWeight: '800', marginBottom: 10 }}>{adminEditingFlowerId ? 'Edit flower' : 'New flower details'}</Text>
                  {[
                    ['id', 'Flower ID (e.g. rose)'],
                    ['name', 'Flower name'],
                    ['subtitle', 'Short subtitle'],
                    ['scientificName', 'Scientific name'],
                    ['description', 'Description'],
                    ['sunlight', 'Sunlight needs'],
                    ['watering', 'Watering guide'],
                    ['care', 'Care tips'],
                    ['image', 'Image URL (HTTPS)'],
                  ].map(([key, placeholder]) => (
                    <TextInput key={key} value={adminFlowerForm[key]} editable={key !== 'id' || !adminEditingFlowerId}
                      onChangeText={(value) => setAdminFlowerForm((current) => ({ ...current, [key]: value }))}
                      placeholder={placeholder} placeholderTextColor="#B99A9A"
                      multiline={['description', 'watering', 'care'].includes(key)}
                      autoCapitalize={key === 'id' ? 'none' : 'sentences'}
                      style={{ borderWidth: 1, borderColor: '#EBD8D2', borderRadius: 9, paddingHorizontal: 11, paddingVertical: 10, color: '#76565B', fontSize: 10, marginBottom: 8, minHeight: ['description', 'watering', 'care'].includes(key) ? 65 : 40, textAlignVertical: 'top', backgroundColor: '#FFFFFF' }} />
                  ))}
                  <Text style={{ color: '#A18483', fontSize: 9, marginBottom: 7 }}>Category</Text>
                  <View style={{ flexDirection: 'row', gap: 7, marginBottom: 12 }}>
                    {['Indoor', 'Outdoor', 'Tropical'].map((category) => (
                      <TouchableOpacity key={category} onPress={() => setAdminFlowerForm((current) => ({ ...current, category }))} style={{ flex: 1, paddingVertical: 9, borderRadius: 8, alignItems: 'center', backgroundColor: adminFlowerForm.category === category ? '#875D64' : '#F8E5DF' }}>
                        <Text style={{ color: adminFlowerForm.category === category ? '#FFFFFF' : '#875D64', fontSize: 8, fontWeight: '800' }}>{category}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity disabled={adminSavingFlower} onPress={saveAdminFlower} style={{ flex: 1, backgroundColor: '#875D64', borderRadius: 9, paddingVertical: 12, alignItems: 'center', opacity: adminSavingFlower ? 0.6 : 1 }}>
                      <Text style={{ color: '#FFFFFF', fontSize: 10, fontWeight: '800' }}>{adminSavingFlower ? 'Saving…' : 'Save flower'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setAdminFlowerFormVisible(false)} style={{ paddingHorizontal: 14, justifyContent: 'center', borderRadius: 9, backgroundColor: '#F8E5DF' }}>
                      <Text style={{ color: '#875D64', fontSize: 10, fontWeight: '800' }}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ) : null}
              {adminFlowers.map((flower) => (
                <View key={flower.id} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#F1E4DE' }}>
                  {flower.image ? <Image source={{ uri: flower.image }} style={{ width: 43, height: 43, borderRadius: 9, marginRight: 10 }} /> : <View style={{ width: 43, height: 43, borderRadius: 9, backgroundColor: '#F8E5DF', marginRight: 10, alignItems: 'center', justifyContent: 'center' }}><Text>🌸</Text></View>}
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '800' }}>{flower.name}</Text>
                    <Text style={{ color: '#A18483', fontSize: 8, marginTop: 3 }}>{flower.category} · {flower.active === false ? 'Hidden' : 'Visible'}</Text>
                  </View>
                  <TouchableOpacity onPress={() => editAdminFlower(flower)} style={{ padding: 8 }}><Text style={{ color: '#95656B', fontSize: 9, fontWeight: '800' }}>Edit</Text></TouchableOpacity>
                  {flower.active !== false ? <TouchableOpacity onPress={() => removeAdminFlower(flower)} style={{ padding: 8 }}><Text style={{ color: '#B66F78', fontSize: 9, fontWeight: '800' }}>Hide</Text></TouchableOpacity> : null}
                </View>
              ))}
            </View>
            {adminOrdersLoading ? (
              <View style={{ backgroundColor: '#FFFBF8', borderRadius: 15, padding: 22, alignItems: 'center' }}>
                <Text style={{ color: '#76565B', fontSize: 11 }}>Loading customer orders…</Text>
              </View>
            ) : adminOrders.length === 0 ? (
              <View style={{ backgroundColor: '#FFFBF8', borderRadius: 15, padding: 22, alignItems: 'center' }}>
                <Text style={{ fontSize: 34, marginBottom: 8 }}>🌷</Text>
                <Text style={{ color: '#76565B', fontSize: 15, fontWeight: '700' }}>No customer orders yet</Text>
                <Text style={{ color: '#A18483', fontSize: 10, marginTop: 6 }}>New order requests will appear here.</Text>
              </View>
            ) : adminOrders.map((order) => (
              <View key={order.id} style={{ backgroundColor: '#FFFBF8', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginBottom: 13 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 9 }}>
                  <Text style={{ color: '#76565B', fontSize: 12, fontWeight: '800', flex: 1 }}>{order.id}</Text>
                  <Text style={{ color: '#A66F78', fontSize: 9, fontWeight: '800' }}>{order.status}</Text>
                </View>
                <Text style={{ color: '#A18483', fontSize: 9, marginBottom: 8 }}>{new Date(order.createdAt).toLocaleString()}</Text>
                {order.items.map((item) => (
                  <Text key={item.id} style={{ color: '#76565B', fontSize: 10, lineHeight: 17 }}>{item.name} × {item.quantity}</Text>
                ))}
                <View style={{ height: 1, backgroundColor: '#F1E4DE', marginVertical: 10 }} />
                <Text style={{ color: '#76565B', fontSize: 10, fontWeight: '700' }}>Customer delivery details</Text>
                <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 5 }}>{order.address}</Text>
                <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15 }}>Phone: {order.phone}</Text>
                <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15 }}>Delivery: {order.deliveryMethod} · Payment: {order.paymentMethod}</Text>
                {order.note ? <Text style={{ color: '#A18483', fontSize: 9, lineHeight: 15, marginTop: 5 }}>Note: {order.note}</Text> : null}
                <Text style={{ color: '#76565B', fontSize: 9, fontWeight: '800', marginTop: 13, marginBottom: 8 }}>UPDATE ORDER STATUS</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
                  {['Confirmed', 'Preparing', 'Ready for collection', 'Out for delivery', 'Completed', 'Cancelled'].map((status) => (
                    <TouchableOpacity
                      key={status}
                      disabled={adminSavingOrderId === order.id || order.status === status}
                      onPress={() => updateAdminOrderStatus(order.id, status)}
                      style={{ borderRadius: 9, paddingHorizontal: 9, paddingVertical: 8, backgroundColor: order.status === status ? '#E7D8D2' : '#F8E5DF', opacity: adminSavingOrderId === order.id ? 0.5 : 1 }}
                    >
                      <Text style={{ color: '#95656B', fontSize: 8, fontWeight: '800' }}>{adminSavingOrderId === order.id && order.status !== status ? 'Saving…' : status}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
            <TouchableOpacity onPress={() => {
              authenticatedApiFetch('/api/admin/orders')
                .then((result) => setAdminOrders(Array.isArray(result.orders) ? result.orders : []))
                .catch((error) => Alert.alert('Refresh failed', error.message || 'Please try again.'));
            }} style={{ alignItems: 'center', paddingVertical: 13 }}>
              <Text style={{ color: '#95656B', fontSize: 10, fontWeight: '800' }}>↻  Refresh orders</Text>
            </TouchableOpacity>
          </View>
        ) : activeTab === 'Favorites' ? (
          <>
            <View style={styles.screenIntro}>
              <Text style={styles.eyebrow}>YOUR PERSONAL COLLECTION</Text>
              <Text style={styles.pageTitle}>Favourite blooms</Text>
              <Text style={styles.pageSubtitle}>All the flowers you have saved in one place</Text>
            </View>
            <View style={styles.favoriteSummary}><Text style={styles.favoriteSummaryIcon}>♡</Text><View style={{ flex: 1 }}><Text style={styles.favoriteSummaryTitle}>{favorites.length} saved flowers</Text><Text style={styles.favoriteSummaryText}>Your little collection of favourites</Text></View><Text style={styles.favoriteSummaryFlower}>🌷</Text></View>
            {visibleFlowers.length === 0 ? (
              <View style={styles.favoriteEmpty}><Text style={styles.favoriteEmptyIcon}>💗</Text><Text style={styles.emptyTitle}>Your garden is waiting</Text><Text style={styles.emptyText}>Tap the heart on a flower to save it here.</Text><TouchableOpacity style={styles.primaryAction} onPress={() => setActiveTab('Explore')}><Text style={styles.primaryActionText}>Explore flowers  →</Text></TouchableOpacity></View>
            ) : (
              <View style={styles.flowerGrid}>
                {visibleFlowers.map((flower) => <TouchableOpacity key={flower.id} activeOpacity={0.9} style={styles.flowerCard} onPress={() => openFlowerDetails(flower)}>
                  <View style={styles.flowerPhotoWrap}><Image source={{ uri: flower.image }} style={styles.flowerPhoto} /><TouchableOpacity style={styles.heartButton} onPress={() => toggleFavorite(flower.id)}><Text style={[styles.heart, styles.heartActive]}>♥</Text></TouchableOpacity></View>
                  <Text style={styles.flowerName}>{flower.name}</Text><Text style={styles.flowerSubtitle}>{flower.subtitle}</Text>
                </TouchableOpacity>)}
              </View>
            )}
          </>
        ) : activeTab === 'Camera' ? (
          <>
            <View style={styles.screenIntro}>
              <Text style={styles.eyebrow}>FLOWER IDENTIFICATION</Text>
              <Text style={styles.pageTitle}>Meet a new bloom</Text>
              <Text style={styles.pageSubtitle}>Take a photo or choose one from your gallery</Text>
            </View>
            <View style={styles.cameraHero}>
              <Text style={styles.cameraHeroFlower}>🌺</Text>
              <Text style={styles.cameraHeroTitle}>What flower is this?</Text>
              <Text style={styles.cameraHeroText}>Upload a clear photo of a flower. BloomSpace will help you explore its name and care information.</Text>
              <TouchableOpacity style={styles.cameraMainButton} onPress={openIdentify}><Text style={styles.cameraMainButtonText}>＋  Choose a flower photo</Text></TouchableOpacity>
            </View>
            {selectedImage ? <View style={styles.uploadedPhotoCard}><Image source={{ uri: selectedImage }} style={styles.uploadedPhoto} /><View style={styles.uploadedPhotoFooter}><Text style={styles.uploadedPhotoTitle}>Your selected photo</Text><TouchableOpacity onPress={openIdentify}><Text style={styles.changePhotoText}>Change photo</Text></TouchableOpacity></View></View> : null}
            {selectedImage ? (
              <>
                <TouchableOpacity style={styles.identifySubmitButton} onPress={identifyFlower} disabled={identifyLoading}>
                  <Text style={styles.identifySubmitButtonText}>{identifyLoading ? 'Identifying...' : '✿  Identify this flower'}</Text>
                </TouchableOpacity>
                {renderIdentificationResult()}
              </>
            ) : null}
            <View style={styles.cameraSteps}>
              <Text style={styles.sectionTitle}>For the best result</Text>
              <View style={styles.cameraStep}><Text style={styles.cameraStepNumber}>01</Text><Text style={styles.cameraStepText}>Capture the flower clearly, preferably in natural light.</Text></View>
              <View style={styles.cameraStep}><Text style={styles.cameraStepNumber}>02</Text><Text style={styles.cameraStepText}>Keep the flower in focus and avoid covering the petals.</Text></View>
              <View style={styles.cameraStep}><Text style={styles.cameraStepNumber}>03</Text><Text style={styles.cameraStepText}>Use one flower in the photo when possible.</Text></View>
            </View>
            <View style={styles.identificationNotice}><Text style={styles.identificationNoticeIcon}>✨</Text><Text style={styles.identificationNoticeText}>AI identification is ready to use once the backend URL and private Pl@ntNet API key are configured.</Text></View>
          </>
        ) : (
          <View style={{ backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 18, paddingTop: 12, paddingBottom: 26 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <View>
                <Text style={{ color: '#714F57', fontSize: 19, fontFamily: 'serif', fontStyle: 'italic' }}>BloomSpace</Text>
                <Text style={{ color: '#A18483', fontSize: 8, letterSpacing: 1.4, marginTop: 3 }}>YOUR LITTLE FLOWER WORLD</Text>
              </View>
              <TouchableOpacity onPress={() => Alert.alert('Notifications', 'Your BloomSpace notifications will appear here when available.')} style={{ width: 40, height: 40, borderRadius: 22, backgroundColor: '#F9DCD5', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#A66F78', fontSize: 19 }}>♧</Text>
                <View style={{ position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: 4, backgroundColor: '#C77F86' }} />
              </TouchableOpacity>
            </View>
            <Text style={{ color: '#B17F82', fontSize: 8, letterSpacing: 1.7, fontWeight: '800', marginBottom: 7 }}>A SPACE THAT GROWS WITH YOU</Text>
            <Text style={{ color: '#714F57', fontSize: 29, lineHeight: 36, fontWeight: '700', fontFamily: 'serif', marginBottom: 16 }}>Your space</Text>

            <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
              <View style={{ width: 54, height: 54, borderRadius: 28, backgroundColor: '#F8E2DE', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Text style={{ color: '#A66F78', fontSize: 23, fontWeight: '700' }}>{authUser ? (authUser.fullName || 'B').trim().charAt(0).toUpperCase() : '🌸'}</Text>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text numberOfLines={1} style={{ color: '#76565B', fontSize: 13, fontWeight: '800' }}>{authUser ? authUser.fullName : 'Welcome, flower lover!'}</Text>
                <Text numberOfLines={1} style={{ color: '#A18483', fontSize: 9, marginTop: 5 }}>{authUser ? authUser.email : 'Sign in to make BloomSpace yours'}</Text>
              </View>
              <TouchableOpacity onPress={() => authUser ? Alert.alert('Edit profile', 'Profile editing will be available in a future update.') : openAuth('login')} style={{ borderWidth: 1, borderColor: '#C9878D', borderRadius: 9, paddingHorizontal: 10, paddingVertical: 8, marginLeft: 8 }}>
                <Text style={{ color: '#A66F78', fontSize: 9, fontWeight: '700' }}>{authUser ? 'Edit' : 'Sign in'}</Text>
              </TouchableOpacity>
            </View>

            <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', paddingVertical: 5, paddingHorizontal: 13, marginBottom: 17 }}>
              {[
                ...(adminAccess ? [{ icon: '🛠️', label: 'Admin order management', action: () => setActiveTab('Admin') }] : []),
                { icon: '📦', label: 'My orders', action: () => setActiveTab('Orders') },
                { icon: '♡', label: 'Favourites', action: () => setActiveTab('Favorites') },
                { icon: '📍', label: 'Delivery addresses', action: () => Alert.alert('Delivery addresses', 'Your saved delivery addresses will be available here in a future update.') },
                { icon: '💳', label: 'Payment methods', action: () => Alert.alert('Payment methods', 'Payment options are selected during checkout. Saved payment methods are not available yet.') },
              ].map((item, index) => (
                <TouchableOpacity key={item.label} onPress={item.action} style={{ minHeight: 54, flexDirection: 'row', alignItems: 'center', borderBottomWidth: index === 3 ? 0 : 1, borderBottomColor: '#F1E4DE' }}>
                  <Text style={{ color: '#B4777F', fontSize: 19, width: 35 }}>{item.icon}</Text>
                  <Text style={{ color: '#76565B', fontSize: 11, fontWeight: '700', flex: 1 }}>{item.label}</Text>
                  <Text style={{ color: '#B99A9A', fontSize: 23 }}>›</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 17 }}>
              <View style={{ width: 36, height: 36, borderRadius: 19, backgroundColor: '#F8EBD2', alignItems: 'center', justifyContent: 'center', marginRight: 11 }}>
                <Text style={{ fontSize: 17 }}>🌙</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: '#76565B', fontSize: 11, fontWeight: '700' }}>Dark mode</Text>
                <Text style={{ color: '#A18483', fontSize: 9, marginTop: 4 }}>A softer view for evening browsing</Text>
              </View>
              <TouchableOpacity onPress={() => Alert.alert('Dark mode', 'Dark mode is not enabled yet. BloomSpace currently uses its light botanical theme.')} style={{ width: 42, height: 24, borderRadius: 14, backgroundColor: '#E9D9D5', justifyContent: 'center', paddingHorizontal: 3 }}>
                <View style={{ width: 18, height: 18, borderRadius: 10, backgroundColor: '#FFFFFF' }} />
              </TouchableOpacity>
            </View>

            <View style={{ backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', paddingHorizontal: 13, marginBottom: 17 }}>
              <TouchableOpacity onPress={() => Alert.alert('Help & support', 'Please contact the BloomSpace team for help with your flower requests. Support messaging will be added in a future update.')} style={{ minHeight: 54, flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ color: '#B4777F', fontSize: 19, width: 35 }}>💬</Text>
                <Text style={{ color: '#76565B', fontSize: 11, fontWeight: '700', flex: 1 }}>Help & support</Text>
                <Text style={{ color: '#B99A9A', fontSize: 23 }}>›</Text>
              </TouchableOpacity>
            </View>

            {authUser ? (
              <TouchableOpacity onPress={signOut} style={{ minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: '#E7C8C5', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,251,248,0.7)' }}>
                <Text style={{ color: '#B66F78', fontSize: 11, fontWeight: '800' }}>Sign out</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => openAuth('login')} style={{ minHeight: 48, borderRadius: 12, backgroundColor: '#875D64', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '800' }}>Sign in / Create account</Text>
              </TouchableOpacity>
            )}
            <Text style={{ color: '#B17F82', fontSize: 8, letterSpacing: 1.2, textAlign: 'center', marginTop: 20 }}>BLOOMSPACE  •  GROW SOMETHING BEAUTIFUL ✿</Text>
          </View>
        )}
      </ScrollView>



      <Modal visible={selectedFlower !== null} animationType="slide" transparent onRequestClose={() => setSelectedFlower(null)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.detailSheet, { backgroundColor: '#FFF0E9', overflow: 'hidden' }]}>
            <View style={styles.detailHandle} />
            {selectedFlower && <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 28 }}>
              <View pointerEvents="none" style={{ position: 'absolute', top: 95, left: 0, zIndex: 5, opacity: 0.6 }}>
                <Text style={{ color: '#83A58D', fontSize: 25 }}>🌿</Text><Text style={{ color: '#D99A9A', fontSize: 22 }}>✿</Text><Text style={{ color: '#83A58D', fontSize: 24 }}>🍃</Text>
              </View>
              <View pointerEvents="none" style={{ position: 'absolute', top: 260, right: 0, zIndex: 5, opacity: 0.6 }}>
                <Text style={{ color: '#D99A9A', fontSize: 23 }}>🌸</Text><Text style={{ color: '#83A58D', fontSize: 24 }}>🌿</Text><Text style={{ color: '#D99A9A', fontSize: 21 }}>✧</Text>
              </View>
              <View style={{ height: 50, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFAF7', borderBottomWidth: 1, borderBottomColor: '#F0DCD5' }}>
                <TouchableOpacity onPress={() => setSelectedFlower(null)}><Text style={{ color: '#A66F78', fontSize: 12 }}>‹  Explore</Text></TouchableOpacity>
                <Text style={{ color: '#714F57', fontSize: 15, fontWeight: '700' }}>Flower Details</Text>
                <View style={{ width: 55 }} />
              </View>
              <View style={{ height: 260, position: 'relative', backgroundColor: '#F3DCD5' }}>
                <Image source={{ uri: selectedFlower.image }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                <TouchableOpacity style={[styles.detailHeart, { position: 'absolute', top: 14, right: 15 }]} onPress={() => toggleFavorite(selectedFlower.id)}>
                  <Text style={styles.detailHeartText}>{favorites.includes(selectedFlower.id) ? '♥' : '♡'}</Text>
                </TouchableOpacity>
              </View>
              <View style={{ paddingHorizontal: 21, paddingTop: 20, paddingBottom: 12, backgroundColor: '#FFFAF7' }}>
                <Text style={{ color: '#B17F82', fontSize: 9, fontWeight: '800', letterSpacing: 1.4 }}>{selectedFlower.category.toUpperCase()} FLOWER</Text>
                <Text style={{ color: '#714F57', fontSize: 27, fontWeight: '700', marginTop: 5 }}>{selectedFlower.name}</Text>
                <Text style={{ color: '#A18483', fontSize: 12, fontStyle: 'italic', marginTop: 3 }}>{selectedFlower.scientificName}</Text>
                <Text style={{ color: '#A66F78', fontSize: 12, fontWeight: '700', marginTop: 13 }}>Price confirmed after order request</Text>
                <Text style={{ color: '#927879', fontSize: 12, lineHeight: 19, marginTop: 12 }}>{selectedFlower.description}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#EEDBD3', paddingVertical: 15, marginTop: 18 }}>
                  {[['☀️','LIGHT',selectedFlower.sunlight.toLowerCase().includes('indirect') ? 'Indirect light' : 'Sunlight'],['💧','WATER','As needed'],['🌿','TYPE',selectedFlower.category]].map(([icon,label,value]) => <View key={label} style={{ flex: 1, alignItems: 'center', paddingHorizontal: 3 }}><Text style={{ fontSize: 20 }}>{icon}</Text><Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '800', marginTop: 5 }}>{label}</Text><Text style={{ color: '#76565B', fontSize: 10, textAlign: 'center', marginTop: 4 }}>{value}</Text></View>)}
                </View>
                <Text style={{ color: '#714F57', fontSize: 19, fontWeight: '700', marginTop: 21, marginBottom: 9 }}>Flower care</Text>
                {[['☀️','SUNLIGHT',selectedFlower.sunlight],['💧','WATERING',selectedFlower.watering],['🌱','CARE TIP',selectedFlower.care]].map(([icon,label,value]) => <View key={label} style={{ flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F1E3DC' }}><Text style={{ width: 34, fontSize: 19 }}>{icon}</Text><View style={{ flex: 1 }}><Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '800', letterSpacing: 1 }}>{label}</Text><Text style={{ color: '#927879', fontSize: 11, lineHeight: 17, marginTop: 4 }}>{value}</Text></View></View>)}
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8E5DF', borderRadius: 12, padding: 13, marginTop: 16 }}><Text style={{ color: '#B77B82', fontSize: 18, marginRight: 9 }}>✧</Text><Text style={{ color: '#91666B', fontSize: 11, flex: 1 }}>Picked fresh and wrapped with care.</Text></View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 19, marginBottom: 15 }}>
                  <Text style={{ color: '#76565B', fontSize: 13, fontWeight: '700' }}>Quantity</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 17 }}>
                    <TouchableOpacity style={styles.quantityButton} onPress={() => setDetailQuantity(v => Math.max(1, v - 1))}><Text style={styles.quantityButtonText}>−</Text></TouchableOpacity>
                    <Text style={{ color: '#76565B', fontSize: 14, fontWeight: '700' }}>{detailQuantity}</Text>
                    <TouchableOpacity style={styles.quantityButton} onPress={() => setDetailQuantity(v => Math.min(99, v + 1))}><Text style={styles.quantityButtonText}>＋</Text></TouchableOpacity>
                  </View>
                </View>
                <TouchableOpacity style={[styles.addToCartButton, { backgroundColor: '#875D64' }]} onPress={() => { addToCart(selectedFlower, detailQuantity); setSelectedFlower(null); }}><Text style={styles.addToCartButtonText}>Add to basket  ·  {detailQuantity}</Text></TouchableOpacity>
                <TouchableOpacity style={[styles.reminderPrimaryButton, { backgroundColor: '#F7E3DE' }]} onPress={() => openReminderModal(selectedFlower)}><Text style={[styles.reminderPrimaryButtonText, { color: '#95656B' }]}>＋  Set care reminder</Text></TouchableOpacity>
                <Text style={{ color: '#B17F82', fontSize: 8, fontWeight: '800', letterSpacing: 1.2, textAlign: 'center', marginTop: 20 }}>BLOOMSPACE  •  LET LIFE BLOOM ✿</Text>
              </View>
            </ScrollView>}
          </View>
        </View>
      </Modal>


      <Modal
        visible={identifyModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIdentifyModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.identifySheet}>
            <View style={styles.detailHandle} />
            <View style={styles.identifyModalHeader}>
              <View style={styles.identifyModalTitleCopy}>
                <Text style={styles.identifyModalTitle}>Identify a flower</Text>
                <Text style={styles.identifyModalSubtitle}>Choose a photo to get started</Text>
              </View>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setIdentifyModalVisible(false)}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedImage ? (
              <View style={styles.previewWrap}>
                <Image source={{ uri: selectedImage }} style={styles.selectedPreview} />
                <TouchableOpacity
                  style={styles.removePhotoButton}
                  onPress={() => setSelectedImage(null)}
                >
                  <Text style={styles.removePhotoText}>Remove photo  ✕</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.uploadPlaceholder}>
                <Text style={styles.uploadPlaceholderIcon}>🌺</Text>
                <Text style={styles.uploadPlaceholderTitle}>Your flower photo goes here</Text>
                <Text style={styles.uploadPlaceholderText}>Take a new photo or choose one from your gallery</Text>
              </View>
            )}

            <TouchableOpacity style={styles.cameraChoiceButton} onPress={() => chooseImage('camera')}>
              <Text style={styles.cameraChoiceIcon}>📷</Text>
              <View style={styles.choiceTextWrap}>
                <Text style={styles.choiceTitle}>Take a photo</Text>
                <Text style={styles.choiceSubtitle}>Use your device camera</Text>
              </View>
              <Text style={styles.choiceArrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.galleryChoiceButton} onPress={() => chooseImage('gallery')}>
              <Text style={styles.cameraChoiceIcon}>🖼️</Text>
              <View style={styles.choiceTextWrap}>
                <Text style={styles.choiceTitle}>Choose from gallery</Text>
                <Text style={styles.choiceSubtitle}>Upload an existing flower photo</Text>
              </View>
              <Text style={styles.choiceArrow}>›</Text>
            </TouchableOpacity>
            {selectedImage ? (
              <>
                <TouchableOpacity style={styles.identifySubmitButton} onPress={identifyFlower} disabled={identifyLoading}>
                  <Text style={styles.identifySubmitButtonText}>{identifyLoading ? 'Identifying...' : '✿  Identify this flower'}</Text>
                </TouchableOpacity>
                {renderIdentificationResult()}
              </>
            ) : null}

            {selectedImage ? (
              <View style={styles.comingSoonNote}>
                <Text style={styles.comingSoonIcon}>✨</Text>
                <Text style={styles.comingSoonText}>Photo selected! Tap “Identify this flower” to get AI suggestions after the backend is configured.</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Modal>


      <Modal
        visible={reminderModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setReminderModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.reminderSheet}>
            <View style={styles.detailHandle} />
            <View style={styles.identifyModalHeader}>
              <View style={styles.identifyModalTitleCopy}>
                <Text style={styles.identifyModalTitle}>Care reminders</Text>
                <Text style={styles.identifyModalSubtitle}>A little routine for a happy garden 🌿</Text>
              </View>
              <TouchableOpacity style={styles.modalCloseButton} onPress={() => setReminderModalVisible(false)}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.reminderFieldLabel}>CHOOSE A FLOWER</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.reminderChoiceList}>
              {flowers.map((flower) => (
                <TouchableOpacity key={flower.id} onPress={() => setReminderFlowerId(flower.id)} style={[styles.reminderChoiceChip, reminderFlowerId === flower.id && styles.reminderChoiceChipSelected]}>
                  <Text style={[styles.reminderChoiceText, reminderFlowerId === flower.id && styles.reminderChoiceTextSelected]}>{flower.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.reminderFieldLabel}>WHAT SHOULD BLOOMSPACE REMIND YOU?</Text>
            <View style={styles.reminderOptionRow}>
              {['Watering', 'Fertilising', 'Pruning'].map((task) => (
                <TouchableOpacity key={task} onPress={() => setReminderTask(task)} style={[styles.reminderOption, reminderTask === task && styles.reminderOptionSelected]}>
                  <Text style={[styles.reminderOptionText, reminderTask === task && styles.reminderOptionTextSelected]}>{task}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.reminderFieldLabel}>REPEAT</Text>
            <View style={styles.reminderOptionRow}>
              {['Daily', 'Weekly'].map((frequency) => (
                <TouchableOpacity key={frequency} onPress={() => setReminderFrequency(frequency)} style={[styles.reminderOption, reminderFrequency === frequency && styles.reminderOptionSelected]}>
                  <Text style={[styles.reminderOptionText, reminderFrequency === frequency && styles.reminderOptionTextSelected]}>{frequency}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.reminderFieldLabel}>REMINDER TIME</Text>
            <View style={styles.reminderOptionRow}>
              {[{ label: '8:00 AM', value: '08:00' }, { label: '5:00 PM', value: '17:00' }].map((time) => (
                <TouchableOpacity key={time.value} onPress={() => setReminderTime(time.value)} style={[styles.reminderOption, reminderTime === time.value && styles.reminderOptionSelected]}>
                  <Text style={[styles.reminderOptionText, reminderTime === time.value && styles.reminderOptionTextSelected]}>{time.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.reminderHelpText}>You can remove a reminder any time from My garden. Watering needs can change with rain and soil moisture, so always check your plant first.</Text>
            <TouchableOpacity style={styles.reminderPrimaryButton} onPress={addCareReminder}>
              <Text style={styles.reminderPrimaryButtonText}>Save my reminder  ✿</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>


      <Modal
        visible={careGuideVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setCareGuideVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.careGuideSheet}>
            <View style={styles.detailHandle} />
            <View style={styles.identifyModalHeader}>
              <View style={styles.identifyModalTitleCopy}>
                <Text style={styles.identifyModalTitle}>A little plant care</Text>
                <Text style={styles.identifyModalSubtitle}>Small habits for a happier garden 🌿</Text>
              </View>
              <TouchableOpacity style={styles.modalCloseButton} onPress={() => setCareGuideVisible(false)}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>💧</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Water with care</Text>
                <Text style={styles.guideTipText}>Check the top layer of soil before watering. Different plants need different watering routines.</Text>
              </View>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>☀️</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Find the right light</Text>
                <Text style={styles.guideTipText}>Place sun-loving flowers in bright spots. Keep plants that prefer indirect light away from harsh midday sun.</Text>
              </View>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>🪴</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Choose good drainage</Text>
                <Text style={styles.guideTipText}>Use pots with drainage holes and a suitable potting mix to help prevent waterlogged roots.</Text>
              </View>
            </View>
            <View style={styles.guideTipCard}>
              <Text style={styles.guideTipIcon}>✂️</Text>
              <View style={styles.guideTipCopy}>
                <Text style={styles.guideTipTitle}>Keep plants tidy</Text>
                <Text style={styles.guideTipText}>Remove faded flowers and damaged leaves with clean tools, and check regularly for pests.</Text>
              </View>
            </View>
            <Text style={styles.guideDisclaimer}>Care needs can vary by flower variety, pot, soil and local conditions.</Text>
          </View>
        </View>
      </Modal>


      <Modal
        visible={profileVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setProfileVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.profileSheet}>
            <View style={styles.detailHandle} />
            <View style={styles.profileTopRow}>
              <View style={styles.profileAvatarLarge}><Text style={styles.profileAvatarEmoji}>🌼</Text></View>
              <View style={styles.profileHeadingCopy}>
                <Text style={styles.profileWelcome}>WELCOME TO BLOOMSPACE</Text>
                <Text style={styles.profileTitle}>Your garden space</Text>
                <Text style={styles.profileSubtitle}>A little place to grow and discover</Text>
              </View>
              <TouchableOpacity style={styles.modalCloseButton} onPress={() => setProfileVisible(false)}>
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.profileStatsRow}>
              <View style={styles.profileStat}>
                <Text style={styles.profileStatNumber}>{flowers.length}</Text>
                <Text style={styles.profileStatLabel}>FLOWERS</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.profileStatNumber}>{favorites.length}</Text>
                <Text style={styles.profileStatLabel}>FAVOURITES</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.profileAction} onPress={() => { setProfileVisible(false); setActiveTab('Favorites'); }}>
              <Text style={styles.profileActionIcon}>♡</Text>
              <View style={styles.profileActionCopy}>
                <Text style={styles.profileActionTitle}>My favourite flowers</Text>
                <Text style={styles.profileActionSubtitle}>See the blooms you have saved</Text>
              </View>
              <Text style={styles.choiceArrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.profileAction} onPress={() => { setProfileVisible(false); openReminderModal(); }}>
              <Text style={styles.profileActionIcon}>⏰</Text>
              <View style={styles.profileActionCopy}>
                <Text style={styles.profileActionTitle}>Care reminders</Text>
                <Text style={styles.profileActionSubtitle}>Set a watering or care schedule</Text>
              </View>
              <Text style={styles.choiceArrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.profileAction} onPress={() => { setProfileVisible(false); setCareGuideVisible(true); }}>
              <Text style={styles.profileActionIcon}>🌿</Text>
              <View style={styles.profileActionCopy}>
                <Text style={styles.profileActionTitle}>Plant care guide</Text>
                <Text style={styles.profileActionSubtitle}>Helpful tips for your garden</Text>
              </View>
              <Text style={styles.choiceArrow}>›</Text>
            </TouchableOpacity>
            {authUser ? (
              <TouchableOpacity style={styles.profileAction} onPress={signOut}>
                <Text style={styles.profileActionIcon}>↪</Text>
                <View style={styles.profileActionCopy}><Text style={styles.profileActionTitle}>Sign out</Text><Text style={styles.profileActionSubtitle}>Sign out of your BloomSpace account</Text></View>
                <Text style={styles.choiceArrow}>›</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.profileAction} onPress={() => { setProfileVisible(false); openAuth('login'); }}>
                <Text style={styles.profileActionIcon}>👤</Text>
                <View style={styles.profileActionCopy}><Text style={styles.profileActionTitle}>Sign in / Create account</Text><Text style={styles.profileActionSubtitle}>Personalise your BloomSpace experience</Text></View>
                <Text style={styles.choiceArrow}>›</Text>
              </TouchableOpacity>
            )}
            <Text style={styles.profileFooter}>GROW SOMETHING BEAUTIFUL TODAY ✿</Text>
          </View>
        </View>
      </Modal>

      <Modal
        visible={authVisible}
        animationType="fade"
        transparent={false}
        statusBarTranslucent
        onRequestClose={() => { if (authUser) setAuthVisible(false); }}
      >
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1762146954502-67ab406a2b52?auto=format&fit=crop&w=1200&q=85' }}
          resizeMode="cover"
          style={styles.authScreen}
        >
          <View style={styles.authBackdropTint} />
          <ScrollView
            contentContainerStyle={styles.authScrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.authDecorTop}>
              <Text style={styles.authDecorFlower}>✿</Text>
              <Text style={styles.authDecorPetal}>✧</Text>
            </View>
            <View style={styles.authCard}>
              <View style={styles.authTopRow}>
                <View style={styles.authBrandLockup}>
                  <View style={styles.authLogo}><Text style={styles.authLogoText}>✿</Text></View>
                  <View>
                    <Text style={styles.authBrandName}>BloomSpace</Text>
                    <Text style={styles.authBrandCaption}>BOTANICAL ATELIER</Text>
                  </View>
                </View>
                {authUser ? (
                  <TouchableOpacity
                    style={styles.authCloseButton}
                    onPress={() => setAuthVisible(false)}
                    accessibilityRole="button"
                    accessibilityLabel="Close sign in"
                  >
                    <Text style={styles.authCloseText}>×</Text>
                  </TouchableOpacity>
                ) : <View style={styles.authCloseButton}><Text style={styles.authCloseText}>✿</Text></View>}
              </View>

              <Text style={styles.authEyebrow}>WELCOME TO YOUR LITTLE GARDEN</Text>
              <Text style={styles.authTitle}>{authMode === 'login' ? 'Welcome back' : 'Create your account'}</Text>
              <Text style={styles.authSubtitle}>
                {authMode === 'login'
                  ? 'Sign in and continue growing with BloomSpace.'
                  : 'Join BloomSpace and keep your favourite blooms close.'}
              </Text>

              <View style={styles.authModeSwitch}>
                <TouchableOpacity
                  style={[styles.authModeButton, authMode === 'login' && styles.authModeButtonActive]}
                  onPress={() => { setAuthMode('login'); setAuthError(''); }}
                >
                  <Text style={[styles.authModeText, authMode === 'login' && styles.authModeTextActive]}>Log in</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.authModeButton, authMode === 'signup' && styles.authModeButtonActive]}
                  onPress={() => { setAuthMode('signup'); setAuthError(''); }}
                >
                  <Text style={[styles.authModeText, authMode === 'signup' && styles.authModeTextActive]}>Sign up</Text>
                </TouchableOpacity>
              </View>

              {authMode === 'signup' ? (
                <>
                  <Text style={styles.authFieldLabel}>YOUR NAME</Text>
                  <TextInput
                    value={authName}
                    onChangeText={setAuthName}
                    placeholder="Enter your name"
                    placeholderTextColor="#A98C99"
                    style={styles.authInput}
                    autoCapitalize="words"
                    returnKeyType="next"
                  />
                </>
              ) : null}

              <Text style={styles.authFieldLabel}>EMAIL ADDRESS</Text>
              <TextInput
                value={authEmail}
                onChangeText={setAuthEmail}
                placeholder="you@example.com"
                placeholderTextColor="#A98C99"
                style={styles.authInput}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />

              <Text style={styles.authFieldLabel}>PASSWORD</Text>
              <View style={styles.authPasswordWrap}>
                <TextInput
                  value={authPassword}
                  onChangeText={setAuthPassword}
                  placeholder="At least 8 characters"
                  placeholderTextColor="#A98C99"
                  style={styles.authPasswordInput}
                  secureTextEntry={!authPasswordVisible}
                  autoCapitalize="none"
                  returnKeyType="done"
                />
                <TouchableOpacity onPress={() => setAuthPasswordVisible((value) => !value)}>
                  <Text style={styles.authShowPassword}>{authPasswordVisible ? 'HIDE' : 'SHOW'}</Text>
                </TouchableOpacity>
              </View>

              {authError ? (
                <View style={styles.authErrorBox}>
                  <Text style={styles.authErrorText}>{authError}</Text>
                </View>
              ) : null}

              <TouchableOpacity
                style={[styles.authSubmitButton, authLoading && styles.authSubmitButtonDisabled]}
                onPress={submitAuthForm}
                disabled={authLoading}
                accessibilityRole="button"
              >
                <Text style={styles.authSubmitText}>
                  {authLoading ? 'Please wait...' : authMode === 'login' ? 'Sign in to BloomSpace' : 'Create my account'}  →
                </Text>
              </TouchableOpacity>

              <Text style={styles.authSwitchPrompt}>
                {authMode === 'login' ? 'New to BloomSpace? ' : 'Already have an account? '}
                <Text
                  style={styles.authSwitchLink}
                  onPress={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthError(''); }}
                >
                  {authMode === 'login' ? 'Create an account' : 'Log in'}
                </Text>
              </Text>
              <View style={styles.authSecurityNote}>
                <Text style={styles.authSecurityIcon}>♡</Text>
                <Text style={styles.authFootnote}>Secure account access powered by Neon Auth.</Text>
              </View>
            </View>
            <Text style={styles.authBottomCaption}>LET YOUR LITTLE GARDEN GROW</Text>
          </ScrollView>
        </ImageBackground>
      </Modal>

      <View style={styles.bottomBar}>
        {[
          { name: 'Home', icon: '⌂' },
          { name: 'Explore', icon: '✿' },
          { name: 'Camera', icon: '▣' },
          { name: 'Favorites', icon: '♡' },
          { name: 'Cart', icon: '🧺' },
          { name: 'Orders', icon: '▤' },
          { name: 'Profile', icon: '○' },
        ].map((item) => {
          const selected = activeTab === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              style={styles.navItem}
              onPress={() => selectTab(item.name)}
            >
              <Text style={[styles.navIcon, selected && styles.navIconSelected]}>
                {item.icon}
              </Text>
              <Text style={[styles.navLabel, selected && styles.navLabelSelected]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF8FB', position: 'relative' },
  pageScroll: { zIndex: 1 },
  globalFlowerLayer: { ...StyleSheet.absoluteFillObject, zIndex: 0, overflow: 'hidden' },
  globalFloatingFlower: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.85)',
  },
  globalFlowerOne: { top: 72, right: 8 },
  globalFlowerTwo: { top: 205, left: -22, width: 62, height: 62, borderRadius: 31 },
  globalFlowerThree: { top: 355, right: -18, width: 58, height: 58, borderRadius: 29 },
  globalFlowerFour: { top: 505, left: 12, width: 46, height: 46, borderRadius: 23 },
  globalFlowerFive: { top: 650, right: 15, width: 52, height: 52, borderRadius: 26 },
  globalFlowerSix: { top: 790, left: -20, width: 60, height: 60, borderRadius: 30 },
  globalFlowerSeven: { top: 930, right: -18, width: 48, height: 48, borderRadius: 24 },
  authSignedInCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCEAF1', borderRadius: 17, padding: 14, marginBottom: 18 },
  authSignedInBadge: { color: '#94677F', fontSize: 7, fontWeight: '800', letterSpacing: 0.7 },
  authEntryCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCE8F0', borderRadius: 17, padding: 14, marginBottom: 18 },
  authEntryIcon: { width: 43, height: 43, borderRadius: 14, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  authEntryEmoji: { fontSize: 22 },
  authEntryCopy: { flex: 1 },
  authEntryTitle: { color: '#704D61', fontSize: 11, fontWeight: '800' },
  authEntrySubtitle: { color: '#A88A9A', fontSize: 9, lineHeight: 14, marginTop: 4 },
  authScreen: { flex: 1, width: '100%', justifyContent: 'center', backgroundColor: '#F5E8ED' },
  authBackdropTint: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(45, 34, 43, 0.28)' },
  authScrollContent: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 22, paddingTop: 46, paddingBottom: 28 },
  authDecorTop: { position: 'absolute', top: 28, right: 25, flexDirection: 'row', alignItems: 'center', opacity: 0.85 },
  authDecorFlower: { color: '#FFF4F2', fontSize: 48 },
  authDecorPetal: { color: '#F8DCE7', fontSize: 28, marginTop: 26, marginLeft: 7 },
  authCard: { width: '100%', maxWidth: 440, alignSelf: 'center', backgroundColor: 'rgba(255, 251, 249, 0.91)', borderRadius: 27, borderWidth: 1, borderColor: 'rgba(255,255,255,0.82)', paddingHorizontal: 23, paddingTop: 22, paddingBottom: 24, shadowColor: '#3B2633', shadowOpacity: 0.18, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 8 },
  authBrandLockup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  authBrandName: { color: '#684B5C', fontSize: 16, fontWeight: '700' },
  authBrandCaption: { color: '#A88E9E', fontSize: 7, letterSpacing: 1.6, marginTop: 3 },
  authCloseButton: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#F7E9EF', alignItems: 'center', justifyContent: 'center' },
  authCloseText: { color: '#805D70', fontSize: 24, lineHeight: 27 },
  authBottomCaption: { color: '#FFF8F7', fontSize: 8, fontWeight: '700', letterSpacing: 2, textAlign: 'center', marginTop: 18 },
  authSecurityNote: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 15 },
  authSecurityIcon: { color: '#C77F9E', fontSize: 15, marginRight: 6 },
  authTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 17 },
  authLogo: { width: 43, height: 43, borderRadius: 16, backgroundColor: '#F7E6ED', alignItems: 'center', justifyContent: 'center' },
  authLogoText: { color: '#C77F9E', fontSize: 25 },
  authEyebrow: { color: '#B87991', fontSize: 8, letterSpacing: 1.5, fontWeight: '800', marginTop: 25 },
  authTitle: { color: '#563E4D', fontSize: 27, fontWeight: '700', marginTop: 8 },
  authSubtitle: { color: '#927B88', fontSize: 11, lineHeight: 17, marginTop: 7, marginBottom: 18 },
  authModeSwitch: { flexDirection: 'row', backgroundColor: '#F3E8ED', borderRadius: 13, padding: 4, marginBottom: 13 },
  authModeButton: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 9 },
  authModeButtonActive: { backgroundColor: '#FFFEFD', shadowColor: '#8E6879', shadowOpacity: 0.08, shadowRadius: 4, elevation: 1 },
  authModeText: { color: '#A78E9B', fontSize: 10, fontWeight: '700' },
  authModeTextActive: { color: '#C77F9E' },
  authFieldLabel: { color: '#A66D85', fontSize: 8, fontWeight: '800', letterSpacing: 1.1, marginTop: 13, marginBottom: 7 },
  authInput: { height: 49, backgroundColor: 'rgba(255,255,255,0.9)', borderWidth: 1, borderColor: '#E9DCE2', borderRadius: 13, paddingHorizontal: 14, color: '#563E4D', fontSize: 12 },
  authPasswordWrap: { height: 49, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.9)', borderWidth: 1, borderColor: '#E9DCE2', borderRadius: 13, paddingHorizontal: 14 },
  authPasswordInput: { flex: 1, color: '#684B5C', fontSize: 11, height: '100%' },
  authShowPassword: { color: '#C77F9E', fontSize: 8, fontWeight: '800', letterSpacing: 0.8, padding: 6 },
  authErrorBox: { backgroundColor: '#FBEDEF', borderRadius: 10, padding: 10, marginTop: 12 },
  authErrorText: { color: '#B85F83', fontSize: 9, lineHeight: 14 },
  authSubmitButton: { backgroundColor: '#8B5E75', borderRadius: 13, alignItems: 'center', paddingVertical: 16, marginTop: 20 },
  authSubmitButtonDisabled: { opacity: 0.6 },
  authSubmitText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', letterSpacing: 0.2 },
  authSwitchPrompt: { color: '#A78E9B', fontSize: 9, textAlign: 'center', marginTop: 16 },
  authSwitchLink: { color: '#A96582', fontWeight: '800' },
  authFootnote: { color: '#9B8791', fontSize: 8, lineHeight: 13, textAlign: 'center' },
  homeScene: { position: 'relative', overflow: 'hidden', backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 20, paddingTop: 8 },
  homeFlowerLayer: { ...StyleSheet.absoluteFillObject, zIndex: 0 },
  homeFloatingFlower: { position: 'absolute', width: 76, height: 76, borderRadius: 38, borderWidth: 3, borderColor: '#FFFFFF', shadowColor: '#C77F9E', shadowOpacity: 0.18, shadowRadius: 12 },
  homeFlowerOne: { top: 105, right: 8 },
  homeFlowerTwo: { top: 420, left: -24, width: 88, height: 88, borderRadius: 44 },
  homeFlowerThree: { top: 790, right: -18, width: 68, height: 68, borderRadius: 34 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 28, paddingBottom: 28 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 23 },
  eyebrow: { color: '#B77A96', fontSize: 9, letterSpacing: 2.2, fontWeight: '700' },
  brand: { color: '#684B5C', fontSize: 32, fontWeight: '800', letterSpacing: -1.2, marginTop: 5 },
  brandDot: { color: '#D58AA8' },
  tagline: { color: '#A78E9B', fontSize: 12, marginTop: 2 },
  avatar: { width: 49, height: 49, borderRadius: 18, backgroundColor: '#FCEAF1', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 25 },
  searchBar: { height: 49, backgroundColor: '#FFFFFF', borderRadius: 15, borderWidth: 1, borderColor: '#F1E3EA', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 23 },
  searchIcon: { fontSize: 25, color: '#B77A96', marginRight: 8 },
  searchInput: { flex: 1, color: '#684B5C', fontSize: 12 },
  clearSearch: { color: '#B77A96', fontSize: 16, padding: 5 },
  heroCard: { minHeight: 225, borderRadius: 23, overflow: 'hidden', marginBottom: 25, backgroundColor: '#A5B39A' },
  heroImage: { borderRadius: 23 },
  heroShade: { flex: 1, minHeight: 225, backgroundColor: 'rgba(35, 48, 34, 0.38)', padding: 20, justifyContent: 'center' },
  heroPill: { alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.22)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6, marginBottom: 13 },
  heroPillText: { color: '#FFFFFF', fontSize: 8, letterSpacing: 1.3, fontWeight: '800' },
  heroTitle: { color: '#FFFFFF', fontSize: 25, fontWeight: '800', lineHeight: 30, letterSpacing: -0.5 },
  heroBody: { color: '#F7F5EF', fontSize: 11, lineHeight: 17, marginTop: 8, maxWidth: 245 },
  heroButton: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 11, paddingHorizontal: 14, paddingVertical: 10, marginTop: 14 },
  heroButtonText: { color: '#5B7654', fontSize: 10, fontWeight: '800' },
  weatherContent: { flex: 1, zIndex: 2, paddingRight: 2 },
  weatherPill: { alignSelf: 'flex-start', backgroundColor: '#F1E3F6', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 20, marginBottom: 12 },
  weatherPillText: { color: '#A36F89', fontSize: 8, letterSpacing: 1.2, fontWeight: '800' },
  weatherTitle: { color: '#825E75', fontSize: 19, fontWeight: '800', lineHeight: 23 },
  weatherBody: { color: '#A88D9D', fontSize: 10, lineHeight: 16, marginTop: 8, maxWidth: 220 },
  weatherButton: { backgroundColor: '#94677F', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, alignSelf: 'flex-start', marginTop: 12 },
  weatherButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  weatherFlower: { fontSize: 72, alignSelf: 'center', marginLeft: -7, zIndex: 1 },
  weatherDecorOne: { position: 'absolute', width: 145, height: 145, borderRadius: 73, backgroundColor: '#DCE7D5', right: -45, top: -55 },
  weatherDecorTwo: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: '#F1F3E9', right: 20, bottom: -63 },
  liveWeatherCard: { backgroundColor: '#FFFFFF', borderRadius: 20, borderWidth: 1, borderColor: '#EDE7E1', padding: 16, marginBottom: 27 },
  weatherCardHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  liveWeatherEyebrow: { color: '#A77E97', fontSize: 8, letterSpacing: 1.5, fontWeight: '800' },
  liveWeatherTitle: { color: '#684B5C', fontSize: 15, fontWeight: '800', marginTop: 4 },
  liveWeatherIcon: { fontSize: 28 },
  weatherSearchRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  weatherCityInput: { flex: 1, height: 42, borderRadius: 11, backgroundColor: '#FFF3F7', paddingHorizontal: 12, color: '#684B5C', fontSize: 11, borderWidth: 1, borderColor: '#F2E4EB' },
  weatherSearchButton: { height: 42, backgroundColor: '#A36F89', paddingHorizontal: 16, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  weatherSearchButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  weatherError: { color: '#B85E68', fontSize: 10, lineHeight: 15, marginBottom: 8 },
  weatherEmptyText: { color: '#A78E9B', fontSize: 10, lineHeight: 16 },
  weatherResultRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  weatherTemperatureBlock: { flex: 1 },
  weatherTemperature: { color: '#94677F', fontSize: 37, fontWeight: '800' },
  weatherCondition: { color: '#704D61', fontSize: 11, fontWeight: '700', marginTop: -2 },
  weatherLocation: { color: '#A78E9B', fontSize: 9, marginTop: 4 },
  weatherMetrics: { flex: 1, paddingLeft: 8 },
  weatherMetric: { color: '#927889', fontSize: 10, marginVertical: 4 },
  weatherAdviceBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#F3EAF7', borderRadius: 13, padding: 12, marginTop: 8 },
  weatherAdviceIcon: { fontSize: 21, marginRight: 9 },
  weatherAdviceCopy: { flex: 1 },
  weatherAdviceTitle: { color: '#94677F', fontSize: 11, fontWeight: '800', marginBottom: 4 },
  weatherAdviceText: { color: '#A88D9D', fontSize: 10, lineHeight: 15 },
  weatherSourceNote: { color: '#B1A3A2', fontSize: 8, textAlign: 'right', marginTop: 8 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sectionTitle: { color: '#684B5C', fontSize: 19, fontWeight: '800', letterSpacing: -0.4 },
  sectionCaption: { color: '#A78E9B', fontSize: 11, marginTop: 4 },
  sectionSparkle: { color: '#D58AA8', fontSize: 25 },
  categoryList: { paddingBottom: 27, gap: 9 },
  categoryChip: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#EDE1DD', backgroundColor: '#FFFFFF', borderRadius: 13, paddingVertical: 10, paddingHorizontal: 13, marginRight: 1 },
  categoryChipSelected: { backgroundColor: '#C77F9E', borderColor: '#C77F9E' },
  categoryIcon: { color: '#C77F9E', fontSize: 13, marginRight: 6 },
  categoryText: { color: '#806B70', fontSize: 11, fontWeight: '600' },
  categoryTextSelected: { color: '#FFFFFF' },
  seeAll: { color: '#C77F9E', fontSize: 11, fontWeight: '700' },
  flowerGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  flowerCard: { width: '48.2%', backgroundColor: '#FFFFFF', borderRadius: 17, padding: 8, marginBottom: 13, borderWidth: 1, borderColor: '#F1E3EA' },
  flowerPhotoWrap: { height: 125, borderRadius: 12, overflow: 'hidden', backgroundColor: '#F2E8E4' },
  flowerPhoto: { width: '100%', height: '100%' },
  heartButton: { position: 'absolute', top: 8, right: 8, width: 29, height: 29, borderRadius: 15, backgroundColor: '#FFFFFFE8', alignItems: 'center', justifyContent: 'center' },
  heart: { color: '#9C7B83', fontSize: 19 },
  heartActive: { color: '#C65D79' },
  flowerName: { color: '#5D414A', fontSize: 12, fontWeight: '800', marginTop: 10 },
  flowerSubtitle: { color: '#A78E9B', fontSize: 9, marginTop: 4, marginBottom: 5 },
  emptyState: { alignItems: 'center', paddingVertical: 28, backgroundColor: '#FFFFFF', borderRadius: 18, marginBottom: 20 },
  emptyEmoji: { fontSize: 35 },
  emptyTitle: { color: '#684B5C', fontWeight: '800', marginTop: 8 },
  emptyText: { color: '#A78E9B', fontSize: 11, marginTop: 4 },
  identifyCard: { backgroundColor: '#FCE8F0', borderRadius: 21, padding: 17, flexDirection: 'row', alignItems: 'center', overflow: 'hidden', marginBottom: 15 },
  identifyCopy: { flex: 1, zIndex: 1 },
  identifyEyebrow: { color: '#A16D7D', fontSize: 8, letterSpacing: 1.2, fontWeight: '800' },
  identifyTitle: { color: '#704D61', fontSize: 17, fontWeight: '800', marginTop: 7 },
  identifyBody: { color: '#A88A9A', fontSize: 10, lineHeight: 15, marginTop: 5, maxWidth: 215 },
  identifyButton: { backgroundColor: '#C77F9E', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, alignSelf: 'flex-start', marginTop: 11 },
  identifyButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  identifyArt: { fontSize: 58, marginLeft: 4 },
  tipCard: { backgroundColor: '#F7F0E5', borderRadius: 18, padding: 15, flexDirection: 'row', alignItems: 'center', marginBottom: 23 },
  tipIconCircle: { width: 43, height: 43, borderRadius: 15, backgroundColor: '#E9E5D7', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  tipIcon: { fontSize: 23 },
  tipCopy: { flex: 1 },
  tipEyebrow: { color: '#9B845D', fontSize: 8, letterSpacing: 1, fontWeight: '800' },
  tipTitle: { color: '#66553E', fontSize: 13, fontWeight: '800', marginTop: 4 },
  tipBody: { color: '#96866F', fontSize: 10, lineHeight: 15, marginTop: 4 },
  footer: { color: '#B9A6B2', textAlign: 'center', fontSize: 8, letterSpacing: 1.6, marginBottom: 4 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(48, 34, 39, 0.35)', justifyContent: 'flex-end' },
  detailSheet: { maxHeight: '91%', backgroundColor: '#FFFAFC', borderTopLeftRadius: 27, borderTopRightRadius: 27, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  detailHandle: { width: 42, height: 4, borderRadius: 3, backgroundColor: '#DCCBCB', alignSelf: 'center', marginBottom: 15 },
  detailImage: { width: '100%', height: 210, borderRadius: 18, backgroundColor: '#F2E8E4' },
  detailCategoryPill: { alignSelf: 'flex-start', backgroundColor: '#FCEAF1', borderRadius: 9, paddingHorizontal: 10, paddingVertical: 6, marginTop: 13 },
  detailCategoryText: { color: '#A36F89', fontSize: 8, fontWeight: '800', letterSpacing: 1.1 },
  detailQuickFacts: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18, marginBottom: 3 },
  detailFactCard: { width: '31.5%', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F1E3EA', borderRadius: 14, paddingVertical: 12, paddingHorizontal: 8, alignItems: 'center' },
  detailFactIcon: { fontSize: 20, marginBottom: 6 },
  detailFactLabel: { color: '#A78E9B', fontSize: 7, fontWeight: '800', letterSpacing: 1 },
  detailFactValue: { color: '#684B5C', fontSize: 9, fontWeight: '800', marginTop: 5, textAlign: 'center' },
  detailTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 17 },
  detailTitleCopy: { flex: 1 },
  detailName: { color: '#684B5C', fontSize: 22, fontWeight: '800' },
  detailScientific: { color: '#A78E9B', fontSize: 12, fontStyle: 'italic', marginTop: 4 },
  detailHeart: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#FCE8F0', alignItems: 'center', justifyContent: 'center' },
  detailHeartText: { color: '#C65D79', fontSize: 25 },
  detailDescription: { color: '#927889', fontSize: 13, lineHeight: 21, marginTop: 15 },
  detailSectionTitle: { color: '#684B5C', fontSize: 18, fontWeight: '800', marginTop: 23, marginBottom: 12 },
  careRow: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 15, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#F1E3EA' },
  careIcon: { fontSize: 23, marginRight: 12 },
  careCopy: { flex: 1 },
  careLabel: { color: '#C77F9E', fontSize: 9, fontWeight: '800', letterSpacing: 1.2, marginBottom: 5 },
  careText: { color: '#927889', fontSize: 12, lineHeight: 18 },
  closeDetailButton: { backgroundColor: '#C77F9E', paddingVertical: 14, borderRadius: 13, alignItems: 'center', marginTop: 10, marginBottom: 8 },
  closeDetailText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  reminderPrimaryButton: { backgroundColor: '#C77F9E', borderRadius: 13, paddingVertical: 14, alignItems: 'center', marginTop: 15, marginBottom: 8 },
  reminderPrimaryButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  detailNoteCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#F7F0E5', borderRadius: 15, padding: 14, marginTop: 7, marginBottom: 13 },
  detailNoteIcon: { fontSize: 22, marginRight: 11 },
  detailNoteCopy: { flex: 1 },
  detailNoteTitle: { color: '#66553E', fontSize: 10, fontWeight: '800', marginBottom: 4 },
  detailNoteText: { color: '#96866F', fontSize: 9, lineHeight: 14 },
  careGuideSheet: { backgroundColor: '#FFFAFC', borderTopLeftRadius: 27, borderTopRightRadius: 27, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 },
  reminderSheet: { maxHeight: '91%', backgroundColor: '#FFFAFC', borderTopLeftRadius: 27, borderTopRightRadius: 27, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 },
  reminderFieldLabel: { color: '#C77F9E', fontSize: 8, fontWeight: '800', letterSpacing: 1.1, marginTop: 15, marginBottom: 9 },
  reminderChoiceList: { gap: 8, paddingBottom: 3 },
  reminderChoiceChip: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F1E3EA', borderRadius: 11, paddingHorizontal: 12, paddingVertical: 10, marginRight: 2 },
  reminderChoiceChipSelected: { backgroundColor: '#FCEAF1', borderColor: '#A9B99F' },
  reminderChoiceText: { color: '#927889', fontSize: 9, fontWeight: '700' },
  reminderChoiceTextSelected: { color: '#94677F' },
  reminderOptionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  reminderOption: { minWidth: 88, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F1E3EA', borderRadius: 11, paddingHorizontal: 13, paddingVertical: 11, alignItems: 'center' },
  reminderOptionSelected: { backgroundColor: '#FCE8F0', borderColor: '#D8AAB8' },
  reminderOptionText: { color: '#927889', fontSize: 10, fontWeight: '700' },
  reminderOptionTextSelected: { color: '#C77F9E' },
  reminderHelpText: { color: '#A78E9B', fontSize: 9, lineHeight: 14, marginTop: 16 },
  guideTipCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 15, borderWidth: 1, borderColor: '#F1E3EA', padding: 14, marginBottom: 10 },
  guideTipIcon: { fontSize: 23, marginRight: 12, marginTop: 1 },
  guideTipCopy: { flex: 1 },
  guideTipTitle: { color: '#684B5C', fontSize: 12, fontWeight: '800', marginBottom: 5 },
  guideTipText: { color: '#927889', fontSize: 11, lineHeight: 17 },
  guideDisclaimer: { color: '#A78E9B', fontSize: 9, lineHeight: 14, marginTop: 5, textAlign: 'center' },
  identifySheet: { backgroundColor: '#FFFAFC', borderTopLeftRadius: 27, borderTopRightRadius: 27, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 },
  identifyModalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  identifyModalTitleCopy: { flex: 1 },
  identifyModalTitle: { color: '#684B5C', fontSize: 22, fontWeight: '800' },
  identifyModalSubtitle: { color: '#A78E9B', fontSize: 11, marginTop: 5 },
  modalCloseButton: { width: 35, height: 35, borderRadius: 12, backgroundColor: '#FCE8F0', alignItems: 'center', justifyContent: 'center' },
  modalCloseText: { color: '#C77F9E', fontSize: 15, fontWeight: '700' },
  uploadPlaceholder: { height: 175, borderRadius: 18, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#DCC8CD', backgroundColor: '#F8EEF0', alignItems: 'center', justifyContent: 'center', padding: 18, marginBottom: 16 },
  uploadPlaceholderIcon: { fontSize: 42, marginBottom: 9 },
  uploadPlaceholderTitle: { color: '#704D61', fontSize: 13, fontWeight: '800' },
  uploadPlaceholderText: { color: '#A78E9B', fontSize: 10, marginTop: 5, textAlign: 'center' },
  previewWrap: { marginBottom: 16 },
  selectedPreview: { width: '100%', height: 210, borderRadius: 18, backgroundColor: '#F2E8E4' },
  removePhotoButton: { alignSelf: 'flex-end', marginTop: 8, paddingVertical: 5, paddingHorizontal: 9 },
  removePhotoText: { color: '#C77F9E', fontSize: 10, fontWeight: '700' },
  cameraChoiceButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 15, borderWidth: 1, borderColor: '#F1E3EA', padding: 14, marginBottom: 9 },
  galleryChoiceButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 15, borderWidth: 1, borderColor: '#F1E3EA', padding: 14, marginBottom: 12 },
  cameraChoiceIcon: { fontSize: 23, marginRight: 13 },
  choiceTextWrap: { flex: 1 },
  choiceTitle: { color: '#684B5C', fontSize: 12, fontWeight: '800' },
  choiceSubtitle: { color: '#A78E9B', fontSize: 10, marginTop: 4 },
  choiceArrow: { color: '#C77F9E', fontSize: 25 },
  identifySubmitButton: { backgroundColor: '#A36F89', borderRadius: 13, paddingVertical: 14, alignItems: 'center', marginBottom: 13 },
  identifySubmitButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  aiResultCard: { backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1, borderColor: '#E5EBDD', padding: 15, marginBottom: 16 },
  aiResultEyebrow: { color: '#A77E97', fontSize: 8, letterSpacing: 1.4, fontWeight: '800', marginBottom: 5 },
  aiResultTitle: { color: '#94677F', fontSize: 14, fontWeight: '800', marginBottom: 8 },
  aiResultText: { color: '#A88D9D', fontSize: 10, lineHeight: 15 },
  aiSpeciesRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#EEF1E9', paddingVertical: 10 },
  aiSpeciesCopy: { flex: 1, paddingRight: 10 },
  aiSpeciesName: { color: '#684B5C', fontSize: 11, fontWeight: '800' },
  aiSpeciesScientific: { color: '#A78E9B', fontSize: 9, fontStyle: 'italic', marginTop: 3 },
  aiConfidence: { color: '#A36F89', fontSize: 12, fontWeight: '800' },
  aiDisclaimer: { color: '#A78E9B', fontSize: 8, lineHeight: 13, marginTop: 6 },
  aiErrorCard: { backgroundColor: '#FBEDEF', borderRadius: 13, padding: 13, marginBottom: 15 },
  aiErrorText: { color: '#B85F83', fontSize: 10, lineHeight: 15 },
  historyCard: { backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1, borderColor: '#F1E3EA', padding: 15, marginBottom: 22 },
  remindersCard: { backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1, borderColor: '#F1E3EA', padding: 15, marginBottom: 22 },
  remindersHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  reminderAddSmall: { backgroundColor: '#FCE8F0', borderRadius: 10, paddingHorizontal: 11, paddingVertical: 8 },
  reminderAddSmallText: { color: '#C77F9E', fontSize: 9, fontWeight: '800' },
  reminderListRow: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F7EDF2', paddingVertical: 10 },
  reminderListIcon: { width: 39, height: 39, borderRadius: 12, backgroundColor: '#F7F0E5', alignItems: 'center', justifyContent: 'center' },
  reminderListEmoji: { fontSize: 18 },
  reminderListCopy: { flex: 1, marginLeft: 10 },
  reminderListTitle: { color: '#684B5C', fontSize: 10, fontWeight: '800' },
  reminderListSubtitle: { color: '#A78E9B', fontSize: 9, marginTop: 4 },
  reminderDeleteButton: { width: 30, height: 30, borderRadius: 10, backgroundColor: '#FBEDEF', alignItems: 'center', justifyContent: 'center' },
  reminderDeleteText: { color: '#B85E68', fontSize: 20, lineHeight: 23 },
  reminderEmptyText: { color: '#A78E9B', fontSize: 10, lineHeight: 15, paddingVertical: 8 },
  reminderMoreText: { color: '#C77F9E', fontSize: 9, fontWeight: '700', marginTop: 7, textAlign: 'right' },
  historyHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  historySubtitle: { color: '#A78E9B', fontSize: 9, marginTop: 3 },
  historyCount: { color: '#C77F9E', backgroundColor: '#FCE8F0', borderRadius: 9, overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 5, fontSize: 9, fontWeight: '800' },
  historyRow: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F7EDF2', paddingVertical: 9 },
  historyThumb: { width: 48, height: 48, borderRadius: 11, backgroundColor: '#FCE8F0' },
  historyCopy: { flex: 1, marginLeft: 11 },
  historyName: { color: '#684B5C', fontSize: 11, fontWeight: '800' },
  historyScientific: { color: '#A78E9B', fontSize: 9, fontStyle: 'italic', marginTop: 3 },
  historyConfidence: { color: '#A36F89', fontSize: 8, fontWeight: '800', marginTop: 4 },
  historyEmpty: { color: '#A78E9B', fontSize: 10, lineHeight: 15, paddingVertical: 8 },
  clearHistoryButton: { alignSelf: 'flex-end', paddingVertical: 7, paddingHorizontal: 4 },
  clearHistoryText: { color: '#C77F9E', fontSize: 9, fontWeight: '800' },
  comingSoonNote: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCEAF1', borderRadius: 13, padding: 12 },
  comingSoonIcon: { fontSize: 18, marginRight: 9 },
  comingSoonText: { flex: 1, color: '#A36F89', fontSize: 10, lineHeight: 15 },
  profileSheet: { backgroundColor: '#FFFAFC', borderTopLeftRadius: 27, borderTopRightRadius: 27, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 30 },
  profileTopRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  profileAvatarLarge: { width: 58, height: 58, borderRadius: 20, backgroundColor: '#FCE8F0', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  profileAvatarEmoji: { fontSize: 30 },
  profileHeadingCopy: { flex: 1 },
  profileWelcome: { color: '#C77F9E', fontSize: 8, letterSpacing: 1.1, fontWeight: '800' },
  profileTitle: { color: '#684B5C', fontSize: 17, fontWeight: '800', marginTop: 4 },
  profileSubtitle: { color: '#A78E9B', fontSize: 9, marginTop: 3 },
  profileStatsRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3EAF7', borderRadius: 16, paddingVertical: 17, marginBottom: 15 },
  profileStat: { flex: 1, alignItems: 'center' },
  profileStatNumber: { color: '#94677F', fontSize: 24, fontWeight: '800' },
  profileStatLabel: { color: '#A88D9D', fontSize: 8, letterSpacing: 1, fontWeight: '800', marginTop: 4 },
  profileStatDivider: { width: 1, height: 34, backgroundColor: '#E7D9EA' },
  profileAction: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F1E3EA', borderRadius: 15, padding: 14, marginBottom: 9 },
  profileActionIcon: { color: '#C77F9E', fontSize: 23, marginRight: 13, width: 27, textAlign: 'center' },
  profileActionCopy: { flex: 1 },
  profileActionTitle: { color: '#684B5C', fontSize: 11, fontWeight: '800' },
  profileActionSubtitle: { color: '#A78E9B', fontSize: 9, marginTop: 4 },
  profileFooter: { color: '#B9A6B2', textAlign: 'center', fontSize: 8, letterSpacing: 1.3, marginTop: 13 },
  screenIntro: { marginBottom: 22, paddingTop: 3 },
  pageTitle: { color: '#684B5C', fontSize: 27, fontWeight: '800', letterSpacing: -0.8, marginTop: 7 },
  pageSubtitle: { color: '#A78E9B', fontSize: 11, marginTop: 5, lineHeight: 17 },
  catalogueHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  catalogueCount: { color: '#C77F9E', fontSize: 10, fontWeight: '700', backgroundColor: '#FCE8F0', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  exploreNote: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCEAF1', borderRadius: 16, padding: 14, marginBottom: 20 },
  exploreNoteIcon: { fontSize: 25, marginRight: 11 },
  exploreNoteTitle: { color: '#94677F', fontSize: 11, fontWeight: '800' },
  exploreNoteText: { color: '#A88D9D', fontSize: 9, lineHeight: 14, marginTop: 4 },
  favoriteSummary: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCE8F0', borderRadius: 18, padding: 16, marginBottom: 20 },
  favoriteSummaryIcon: { color: '#C77F9E', fontSize: 31, marginRight: 12 },
  favoriteSummaryTitle: { color: '#704D61', fontSize: 13, fontWeight: '800' },
  favoriteSummaryText: { color: '#A88A9A', fontSize: 9, marginTop: 4 },
  favoriteSummaryFlower: { fontSize: 34 },
  favoriteEmpty: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 28, marginTop: 10, borderWidth: 1, borderColor: '#F1E3EA' },
  favoriteEmptyIcon: { fontSize: 43, marginBottom: 10 },
  primaryAction: { backgroundColor: '#C77F9E', borderRadius: 11, paddingHorizontal: 17, paddingVertical: 11, marginTop: 17 },
  primaryActionText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  cameraHero: { backgroundColor: '#FCE8F0', borderRadius: 22, alignItems: 'center', padding: 22, marginBottom: 18 },
  cameraHeroFlower: { fontSize: 66, marginBottom: 9 },
  cameraHeroTitle: { color: '#704D61', fontSize: 19, fontWeight: '800' },
  cameraHeroText: { color: '#A88A9A', fontSize: 10, lineHeight: 16, textAlign: 'center', marginTop: 7, maxWidth: 270 },
  cameraMainButton: { backgroundColor: '#C77F9E', borderRadius: 12, paddingHorizontal: 19, paddingVertical: 13, marginTop: 17 },
  cameraMainButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  uploadedPhotoCard: { backgroundColor: '#FFFFFF', borderRadius: 17, padding: 9, borderWidth: 1, borderColor: '#F1E3EA', marginBottom: 20 },
  uploadedPhoto: { width: '100%', height: 190, borderRadius: 12 },
  uploadedPhotoFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 5, paddingTop: 11, paddingBottom: 4 },
  uploadedPhotoTitle: { color: '#684B5C', fontSize: 11, fontWeight: '800' },
  changePhotoText: { color: '#C77F9E', fontSize: 10, fontWeight: '700' },
  cameraSteps: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, marginBottom: 15, borderWidth: 1, borderColor: '#F1E3EA' },
  cameraStep: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  cameraStepNumber: { color: '#C77F9E', fontSize: 10, fontWeight: '800', backgroundColor: '#FCE8F0', borderRadius: 9, overflow: 'hidden', paddingHorizontal: 8, paddingVertical: 6, marginRight: 10 },
  cameraStepText: { color: '#927889', fontSize: 10, lineHeight: 15, flex: 1 },
  identificationNotice: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCEAF1', borderRadius: 14, padding: 13, marginBottom: 20 },
  identificationNoticeIcon: { fontSize: 20, marginRight: 9 },
  identificationNoticeText: { flex: 1, color: '#A36F89', fontSize: 10, lineHeight: 15 },
  profileHeroCard: { backgroundColor: '#FCEAF1', borderRadius: 22, alignItems: 'center', padding: 20, marginBottom: 24 },
  profileHeroTitle: { color: '#825E75', fontSize: 18, fontWeight: '800', marginTop: 10 },
  profileHeroSubtitle: { color: '#A88D9D', fontSize: 10, marginTop: 4 },
  settingsCard: { backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1, borderColor: '#F1E3EA', padding: 15, marginTop: 10, marginBottom: 20 },
  settingsTitle: { color: '#684B5C', fontSize: 12, fontWeight: '800', marginBottom: 8 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#F7EDF2' },
  settingsIcon: { fontSize: 20, marginRight: 12, width: 25, textAlign: 'center' },
  settingsValue: { color: '#C77F9E', fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  bottomBar: { height: 78, backgroundColor: '#FFF0E9', borderTopWidth: 1, borderTopColor: '#F2E2EA', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingBottom: 5 },
  cartItemCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1, borderColor: '#F1E3EA', padding: 10, marginBottom: 12 },
  cartItemImage: { width: 92, height: 112, borderRadius: 12, backgroundColor: '#FCE8F0' },
  cartItemCopy: { flex: 1, paddingLeft: 12, justifyContent: 'center' },
  cartItemName: { color: '#684B5C', fontSize: 13, fontWeight: '800' },
  cartItemSubtitle: { color: '#A78E9B', fontSize: 9, marginTop: 4 },
  cartPriceNote: { color: '#C77F9E', fontSize: 9, fontWeight: '700', marginTop: 7 },
  quantityRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  quantityButton: { width: 27, height: 27, borderRadius: 9, backgroundColor: '#FCE8F0', alignItems: 'center', justifyContent: 'center' },
  quantityButtonText: { color: '#94677F', fontSize: 17, fontWeight: '700' },
  quantityValue: { color: '#684B5C', fontSize: 11, fontWeight: '800', marginHorizontal: 11 },
  removeCartText: { color: '#B97991', fontSize: 9, fontWeight: '700', marginLeft: 14 },
  cartInfoCard: { backgroundColor: '#FCEEF4', borderRadius: 15, padding: 15, marginTop: 8, marginBottom: 16 },
  cartInfoTitle: { color: '#754F68', fontSize: 12, fontWeight: '800' },
  cartInfoText: { color: '#987F90', fontSize: 9, lineHeight: 15, marginTop: 6 },
  checkoutButton: { backgroundColor: '#754F68', borderRadius: 13, paddingVertical: 15, alignItems: 'center', marginTop: 8, marginBottom: 12 },
  checkoutButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  checkoutSection: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 15, borderWidth: 1, borderColor: '#F1E3EA', marginBottom: 15 },
  checkoutSectionTitle: { color: '#754F68', fontSize: 11, fontWeight: '800', marginTop: 12, marginBottom: 8 },
  checkoutInput: { minHeight: 46, borderRadius: 11, borderWidth: 1, borderColor: '#F1E3EA', backgroundColor: '#FFFCFE', paddingHorizontal: 12, paddingVertical: 11, color: '#684B5C', fontSize: 10 },
  checkoutNoteInput: { minHeight: 78, textAlignVertical: 'top' },
  checkoutOption: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 11, borderWidth: 1, borderColor: '#F1E3EA', marginBottom: 8, backgroundColor: '#FFFCFE' },
  checkoutOptionSelected: { borderColor: '#C77F9E', backgroundColor: '#FCEEF4' },
  checkoutOptionIcon: { fontSize: 18, marginRight: 10 },
  checkoutOptionText: { color: '#684B5C', fontSize: 10, fontWeight: '700', flex: 1 },
  checkoutRadio: { color: '#C77F9E', fontSize: 14 },
  checkoutHint: { color: '#A78E9B', fontSize: 8, lineHeight: 13, marginTop: 3, marginBottom: 5 },
  backToCartButton: { alignItems: 'center', paddingVertical: 10, marginBottom: 15 },
  backToCartText: { color: '#9B8292', fontSize: 10, fontWeight: '700' },
  orderCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 15, borderWidth: 1, borderColor: '#F1E3EA', marginBottom: 14 },
  orderTopRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  orderNumber: { color: '#754F68', fontSize: 9, fontWeight: '800', letterSpacing: 0.6 },
  orderDate: { color: '#A78E9B', fontSize: 8, marginTop: 4 },
  orderStatus: { color: '#94677F', fontSize: 8, fontWeight: '800', backgroundColor: '#FCEEF4', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 6 },
  orderItemRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderTopWidth: 1, borderTopColor: '#F7EDF2' },
  orderItemText: { color: '#806579', fontSize: 9, flexShrink: 1 },
  orderDivider: { height: 1, backgroundColor: '#F1E3EA', marginVertical: 10 },
  orderStepActive: { color: '#94677F', fontSize: 10, fontWeight: '800', marginBottom: 8 },
  orderStepPending: { color: '#B9A6B2', fontSize: 9, marginBottom: 8 },
  orderMeta: { color: '#987F90', fontSize: 8, lineHeight: 13, marginTop: 5 },
  orderDisclaimer: { color: '#B19AA8', fontSize: 8, lineHeight: 13, marginTop: 10, fontStyle: 'italic' },
  addToCartButton: { backgroundColor: '#754F68', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 16, marginBottom: 9 },
  addToCartButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navIcon: { color: '#8B958F', fontSize: 22, height: 25 },
  navIconSelected: { color: '#754F68' },
  navLabel: { color: '#8B958F', fontSize: 9, marginTop: 3 },
  navLabelSelected: { color: '#754F68', fontWeight: '800' },

  // Figma-inspired BloomSpace home screen styles.
  figmaHomeHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 25 },
  figmaBrandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  figmaBrandMark: { width: 40, height: 40, borderRadius: 22, borderWidth: 1, borderColor: '#B8CBC0', backgroundColor: '#EEF3EC', alignItems: 'center', justifyContent: 'center' },
  figmaBrandLetter: { color: '#754F68', fontSize: 25, fontStyle: 'italic', fontFamily: 'serif' },
  figmaBrandName: { color: '#754F68', fontSize: 18, fontWeight: '600', fontFamily: 'serif' },
  figmaBrandCaption: { color: '#A88E9E', fontSize: 7, letterSpacing: 2, marginTop: 4 },
  figmaRoundButton: { width: 40, height: 40, borderRadius: 22, borderWidth: 1, borderColor: '#F2E2EA', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFCFE' },
  figmaBell: { color: '#754F68', fontSize: 21 },
  figmaNotificationDot: { position: 'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius: 5, backgroundColor: '#E8A0B8', borderWidth: 1, borderColor: '#FFFCFE' },
  figmaWelcome: { marginBottom: 20 },
  figmaGreeting: { color: '#A88E9E', fontSize: 9, letterSpacing: 1.4, marginBottom: 8, fontWeight: '600' },
  figmaWelcomeTitle: { color: '#754F68', fontSize: 30, lineHeight: 36, fontFamily: 'serif' },
  figmaWelcomeAccent: { color: '#C77F9E', fontSize: 30, lineHeight: 36, fontFamily: 'serif', fontStyle: 'italic' },
  figmaSearch: { height: 49, borderWidth: 1, borderColor: '#F1E3EB', backgroundColor: '#FFF1F6', borderRadius: 14, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 19 },
  figmaSearchIcon: { color: '#9B8292', fontSize: 23, marginRight: 10 },
  figmaSearchInput: { flex: 1, color: '#754F68', fontSize: 12, paddingVertical: 0 },
  figmaClear: { color: '#9B8292', fontSize: 20, paddingLeft: 8 },
  figmaHero: { height: 290, borderRadius: 22, overflow: 'hidden', justifyContent: 'flex-start', marginBottom: 30, backgroundColor: '#F4E4EC' },
  figmaHeroImage: { borderRadius: 22 },
  figmaHeroShade: { flex: 1, paddingHorizontal: 21, paddingTop: 28, backgroundColor: 'rgba(27,52,44,0.40)' },
  figmaHeroEyebrow: { color: '#FFFFFF', fontSize: 8, letterSpacing: 2, fontWeight: '700', marginBottom: 13 },
  figmaHeroTitle: { color: '#FFFFFF', fontSize: 27, lineHeight: 31, fontFamily: 'serif' },
  figmaHeroText: { color: '#FFFFFF', opacity: 0.9, fontSize: 10, lineHeight: 15, marginTop: 10, maxWidth: 210 },
  figmaHeroButton: { alignSelf: 'flex-start', backgroundColor: '#FFFCFE', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, marginTop: 15 },
  figmaHeroButtonText: { color: '#754F68', fontSize: 10, fontWeight: '700' },
  figmaHeroDot: { width: 5, height: 5, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.55)' },
  figmaHeroDotActive: { width: 18, height: 5, borderRadius: 5, backgroundColor: '#FFFFFF' },
  figmaHeroDots: { position: 'absolute', bottom: 14, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 7 },
  figmaSectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14, marginTop: 2 },
  figmaSectionTitle: { color: '#754F68', fontSize: 21, fontWeight: '600', fontFamily: 'serif' },
  figmaSectionSub: { color: '#9B8292', fontSize: 9, marginTop: 4 },
  figmaSeeAll: { color: '#9C8796', fontSize: 10, paddingBottom: 2 },
  figmaCategoryRow: { paddingRight: 8, gap: 10, marginBottom: 25 },
  figmaCategoryCard: { width: 118, height: 126, borderRadius: 18, padding: 14, justifyContent: 'flex-start' },
  figmaCategorySymbol: { color: '#754F68', fontSize: 25, height: 48, fontFamily: 'serif' },
  figmaCategoryName: { color: '#754F68', fontSize: 13, fontWeight: '600', fontFamily: 'serif' },
  figmaCategorySubtitle: { color: '#9B8292', fontSize: 8, marginTop: 4 },
  homeServicesSection: { marginBottom: 24 },
  homeServicesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  homeServiceCard: { width: '48.5%', minHeight: 142, borderRadius: 17, padding: 13, marginBottom: 11, borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)' },
  homeServiceIcon: { fontSize: 25, marginBottom: 9 },
  homeServiceTitle: { color: '#754F68', fontSize: 13, fontWeight: '700', fontFamily: 'serif' },
  homeServiceSubtitle: { color: '#9B8292', fontSize: 8, lineHeight: 13, marginTop: 4 },
  homeServiceLink: { color: '#94677F', fontSize: 8, fontWeight: '800', marginTop: 9 },
  figmaCareCard: { backgroundColor: '#F7EAF1', borderColor: '#EEDDE8', borderWidth: 1, borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'flex-start', gap: 11, marginBottom: 30 },
  figmaWeatherIcon: { width: 42, height: 42, borderRadius: 22, backgroundColor: '#FFF9E8', alignItems: 'center', justifyContent: 'center' },
  figmaWeatherEmoji: { color: '#C49C50', fontSize: 25 },
  figmaCareCopy: { flex: 1 },
  figmaCareEyebrow: { color: '#A88E9E', fontSize: 7, letterSpacing: 1.3, fontWeight: '700' },
  figmaCareTitle: { color: '#754F68', fontSize: 14, fontWeight: '600', fontFamily: 'serif', marginTop: 4 },
  figmaCareText: { color: '#987F90', fontSize: 9, lineHeight: 14, marginTop: 4 },
  figmaWeatherSearch: { flexDirection: 'row', alignItems: 'center', marginTop: 9, gap: 6 },
  figmaWeatherInput: { flex: 1, height: 34, borderRadius: 8, backgroundColor: '#FFFCFE', paddingHorizontal: 9, fontSize: 9, color: '#754F68' },
  figmaWeatherButton: { height: 34, borderRadius: 8, backgroundColor: '#754F68', paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  figmaWeatherButtonText: { color: '#FFFFFF', fontSize: 9, fontWeight: '600' },
  figmaWeatherError: { color: '#B85E68', fontSize: 9, marginTop: 5 },
  figmaProductGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 28 },
  figmaProductCard: { width: '48.5%', marginBottom: 17 },
  figmaProductImageWrap: { height: 166, borderRadius: 17, overflow: 'hidden', position: 'relative', backgroundColor: '#EEE' },
  figmaProductImage: { width: '100%', height: '100%' },
  figmaHeartButton: { position: 'absolute', top: 9, right: 9, width: 31, height: 31, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center' },
  figmaHeartButtonActive: { backgroundColor: '#FFF0F0' },
  figmaHeart: { color: '#9C718A', fontSize: 18 },
  figmaHeartActive: { color: '#D77F9C' },
  figmaProductCopy: { paddingTop: 8, paddingHorizontal: 2 },
  figmaProductRating: { color: '#B58A9A', fontSize: 8, textAlign: 'right', marginBottom: 2 },
  figmaProductName: { color: '#754F68', fontSize: 14, fontWeight: '600', fontFamily: 'serif' },
  figmaProductSubtitle: { color: '#A88E9E', fontSize: 8, marginTop: 3 },
  figmaProductLink: { color: '#754F68', fontSize: 9, fontWeight: '600', marginTop: 6 },
  figmaIdentifyBanner: { backgroundColor: '#754F68', borderRadius: 21, padding: 19, flexDirection: 'row', alignItems: 'center', overflow: 'hidden', marginBottom: 25 },
  figmaIdentifyCopy: { flex: 1, paddingRight: 3 },
  figmaIdentifyEyebrow: { color: '#F4C8D9', fontSize: 7, letterSpacing: 1.7, fontWeight: '700' },
  figmaIdentifyTitle: { color: '#FFFFFF', fontSize: 21, fontFamily: 'serif', marginTop: 6 },
  figmaIdentifyText: { color: '#F6DCE7', fontSize: 9, lineHeight: 14, marginTop: 5 },
  figmaIdentifyButton: { backgroundColor: '#FBE3EC', borderRadius: 9, paddingHorizontal: 11, paddingVertical: 9, alignSelf: 'flex-start', marginTop: 12 },
  figmaIdentifyButtonText: { color: '#85586F', fontSize: 9, fontWeight: '700' },
  figmaIdentifyArt: { fontSize: 65, marginLeft: 4 },
  figmaFooterNote: { backgroundColor: '#FCEEF4', borderRadius: 20, padding: 23, alignItems: 'center', marginBottom: 10 },
  figmaFooterTitle: { color: '#754F68', fontSize: 18, fontFamily: 'serif', fontWeight: '600' },
  figmaFooterText: { color: '#78827C', fontSize: 9, textAlign: 'center', marginTop: 7 },


  // Peach-pink botanical home screen.
  homeScene: { position: 'relative', overflow: 'hidden', backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 20, paddingTop: 8 },
  homeNewContent: { position: 'relative', zIndex: 2, paddingBottom: 16 },
  homeBotanicalTopLeft: { position: 'absolute', top: 5, left: -12, zIndex: 0, opacity: 0.46, transform: [{ rotate: '-18deg' }] },
  homeBotanicalTopRight: { position: 'absolute', top: 135, right: -15, zIndex: 0, opacity: 0.40, transform: [{ rotate: '18deg' }] },
  homeBotanicalBottomLeft: { position: 'absolute', bottom: 160, left: -13, zIndex: 0, opacity: 0.42, transform: [{ rotate: '22deg' }] },
  homeBotanicalBottomRight: { position: 'absolute', bottom: 12, right: -12, zIndex: 0, opacity: 0.44, transform: [{ rotate: '-20deg' }] },
  homeBranchText: { color: '#8DA78A', fontSize: 54, lineHeight: 45, fontWeight: '300' },
  homeLeafText: { color: '#8CA78A', fontSize: 23, lineHeight: 30 },
  homePetalText: { color: '#DFA0A0', fontSize: 20, lineHeight: 27 },
  homeNewHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 25 },
  homeNewBrand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  homeNewBrandMark: { width: 42, height: 42, borderRadius: 22, backgroundColor: '#F9DCD5', borderWidth: 1, borderColor: '#EAC7BE', alignItems: 'center', justifyContent: 'center' },
  homeNewBrandMarkText: { color: '#B96F79', fontSize: 25 },
  homeNewBrandName: { color: '#714F57', fontSize: 19, fontWeight: '700', fontFamily: 'serif' },
  homeNewBrandCaption: { color: '#AD8588', fontSize: 7, letterSpacing: 1.5, marginTop: 3 },
  homeNewHeaderActions: { flexDirection: 'row', gap: 8 },
  homeNewIconButton: { width: 38, height: 38, borderRadius: 20, backgroundColor: 'rgba(255,250,247,0.92)', borderWidth: 1, borderColor: '#F0DCD5', alignItems: 'center', justifyContent: 'center' },
  homeNewHeaderIcon: { color: '#91666B', fontSize: 20 },
  homeNewCartDot: { position: 'absolute', width: 7, height: 7, borderRadius: 4, backgroundColor: '#D98691', top: 7, right: 7 },
  homeNewWelcome: { marginBottom: 17 },
  homeNewGreeting: { color: '#B17F82', fontSize: 8, letterSpacing: 1.6, fontWeight: '800', marginBottom: 7 },
  homeNewWelcomeTitle: { color: '#714F57', fontSize: 27, fontWeight: '700', fontFamily: 'serif' },
  homeNewWelcomeText: { color: '#A17F80', fontSize: 11, marginTop: 5 },
  homeNewSearch: { height: 46, borderRadius: 24, backgroundColor: 'rgba(255,251,248,0.95)', borderWidth: 1, borderColor: '#F0DCD5', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginBottom: 19 },
  homeNewSearchIcon: { color: '#A98283', fontSize: 23, marginRight: 9 },
  homeNewSearchPlaceholder: { color: '#B69A98', fontSize: 10, flex: 1 },
  homeNewSearchAction: { color: '#B77B82', fontSize: 16 },
  homeNewHeroCard: { borderRadius: 20, overflow: 'hidden', marginBottom: 27, borderWidth: 1, borderColor: '#F1DAD2', backgroundColor: '#E9CFC5' },
  homeNewHeroImage: { height: 265, justifyContent: 'flex-end' },
  homeNewHeroImageStyle: { borderRadius: 20 },
  homeNewHeroShade: { flex: 1, justifyContent: 'flex-end', padding: 19, backgroundColor: 'rgba(69,43,45,0.34)' },
  homeNewHeroEyebrow: { color: '#FFF6EF', fontSize: 8, letterSpacing: 1.8, fontWeight: '800', marginBottom: 9 },
  homeNewHeroTitle: { color: '#FFFFFF', fontSize: 24, lineHeight: 29, fontWeight: '700', fontFamily: 'serif' },
  homeNewHeroText: { color: '#FFF8F2', fontSize: 10, marginTop: 8 },
  homeNewHeroButton: { alignSelf: 'flex-start', backgroundColor: '#FFF8F3', borderRadius: 20, paddingHorizontal: 17, paddingVertical: 10, marginTop: 13 },
  homeNewHeroButtonText: { color: '#875C61', fontSize: 10, fontWeight: '800' },
  homeNewSectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12, marginTop: 2 },
  homeNewSectionTitle: { color: '#714F57', fontSize: 19, fontWeight: '700', fontFamily: 'serif' },
  homeNewSectionSub: { color: '#A98787', fontSize: 9, marginTop: 4 },
  homeNewSeeAll: { color: '#A76E77', fontSize: 9, fontWeight: '700', paddingBottom: 2 },
  homeNewOccasionRow: { gap: 9, paddingBottom: 5, marginBottom: 22 },
  homeNewOccasionCard: { width: 104, height: 94, borderRadius: 16, padding: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)' },
  homeNewOccasionIcon: { fontSize: 24, marginBottom: 7 },
  homeNewOccasionLabel: { color: '#76565B', fontSize: 9, fontWeight: '700', textAlign: 'center' },
  homeNewGiftGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  homeNewGiftCard: { width: '48.5%', backgroundColor: 'rgba(255,251,248,0.94)', borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#F0DDD6' },
  homeNewGiftImage: { width: '100%', height: 108, backgroundColor: '#F3DED7' },
  homeNewGiftCopy: { padding: 11 },
  homeNewGiftTitle: { color: '#76565B', fontSize: 11, fontWeight: '800' },
  homeNewGiftSubtitle: { color: '#A98787', fontSize: 8, marginTop: 4 },
  homeNewGiftLink: { color: '#B4777F', fontSize: 8, fontWeight: '800', marginTop: 9 },
  homeNewWreathCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,251,248,0.92)', borderRadius: 15, borderWidth: 1, borderColor: '#F0DDD6', padding: 9, marginBottom: 24 },
  homeNewWreathImage: { width: 57, height: 57, borderRadius: 10, marginRight: 11 },
  homeNewWreathCopy: { flex: 1 },
  homeNewWreathArrow: { color: '#B4777F', fontSize: 25, paddingHorizontal: 8 },
  homeNewFlowerGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 22 },
  homeNewFlowerCard: { width: '48.5%', backgroundColor: 'rgba(255,251,248,0.94)', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', overflow: 'hidden', marginBottom: 13 },
  homeNewFlowerImageWrap: { height: 145, position: 'relative', backgroundColor: '#F3DED7' },
  homeNewFlowerImage: { width: '100%', height: '100%' },
  homeNewFavoriteButton: { position: 'absolute', top: 8, right: 8, width: 29, height: 29, borderRadius: 16, backgroundColor: 'rgba(255,250,247,0.94)', alignItems: 'center', justifyContent: 'center' },
  homeNewFavoriteActive: { backgroundColor: '#F9DCE1' },
  homeNewFavoriteText: { color: '#C47D87', fontSize: 17 },
  homeNewFlowerCopy: { paddingHorizontal: 10, paddingTop: 9 },
  homeNewFlowerName: { color: '#76565B', fontSize: 12, fontWeight: '800' },
  homeNewFlowerSubtitle: { color: '#A98787', fontSize: 8, marginTop: 4 },
  homeNewFlowerLink: { color: '#B4777F', fontSize: 8, fontWeight: '700', marginTop: 7 },
  homeNewAddButton: { marginHorizontal: 9, marginTop: 9, marginBottom: 10, borderRadius: 9, backgroundColor: '#F7E3DE', paddingVertical: 8, alignItems: 'center' },
  homeNewAddButtonText: { color: '#95656B', fontSize: 8, fontWeight: '800' },
  homeNewAiCard: { backgroundColor: '#875D64', borderRadius: 19, padding: 17, flexDirection: 'row', alignItems: 'center', marginBottom: 16, overflow: 'hidden' },
  homeNewAiCopy: { flex: 1, paddingRight: 4 },
  homeNewAiEyebrow: { color: '#F8D8D5', fontSize: 7, letterSpacing: 1.5, fontWeight: '800' },
  homeNewAiTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: '700', fontFamily: 'serif', marginTop: 6 },
  homeNewAiText: { color: '#F8E8E3', fontSize: 9, lineHeight: 14, marginTop: 5 },
  homeNewAiButton: { backgroundColor: '#FBE7E1', borderRadius: 10, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 9, marginTop: 11 },
  homeNewAiButtonText: { color: '#855A62', fontSize: 9, fontWeight: '800' },
  homeNewAiArt: { fontSize: 49, marginLeft: 4 },
  homeNewWeatherCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: 'rgba(255,251,248,0.94)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 13, marginBottom: 24 },
  homeNewWeatherIcon: { width: 38, height: 38, borderRadius: 20, backgroundColor: '#F8EBD2', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  homeNewWeatherEmoji: { color: '#B98B4E', fontSize: 22 },
  homeNewWeatherCopy: { flex: 1 },
  homeNewWeatherEyebrow: { color: '#B17F82', fontSize: 7, letterSpacing: 1.1, fontWeight: '800' },
  homeNewWeatherTitle: { color: '#76565B', fontSize: 12, fontWeight: '800', marginTop: 5 },
  homeNewWeatherText: { color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 5 },
  homeNewWeatherSearch: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 9 },
  homeNewWeatherInput: { flex: 1, height: 33, borderRadius: 8, backgroundColor: '#FFF5F0', paddingHorizontal: 9, fontSize: 8, color: '#76565B' },
  homeNewWeatherButton: { height: 33, borderRadius: 8, backgroundColor: '#875D64', paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  homeNewWeatherButtonText: { color: '#FFFFFF', fontSize: 8, fontWeight: '800' },
  homeNewWeatherError: { color: '#B85E68', fontSize: 8, marginTop: 5 },
  homeNewServicesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  homeNewServiceCard: { width: '48.5%', minHeight: 105, borderRadius: 15, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.9)' },
  homeNewServiceIcon: { fontSize: 21, marginBottom: 6 },
  homeNewServiceTitle: { color: '#76565B', fontSize: 10, fontWeight: '800' },
  homeNewServiceSubtitle: { color: '#A18483', fontSize: 8, lineHeight: 12, marginTop: 4 },
  homeNewFooter: { alignItems: 'center', backgroundColor: 'rgba(255,249,245,0.8)', borderRadius: 18, padding: 19, marginBottom: 10, borderWidth: 1, borderColor: '#F1DDD6' },
  homeNewFooterFlower: { color: '#D38F96', fontSize: 23 },
  homeNewFooterTitle: { color: '#76565B', fontSize: 16, fontWeight: '700', fontFamily: 'serif', marginTop: 5 },
  homeNewFooterText: { color: '#A18483', fontSize: 8, textAlign: 'center', marginTop: 6 },
  homeNewFooterBrand: { color: '#B17F82', fontSize: 7, letterSpacing: 1.1, fontWeight: '800', marginTop: 12 },

  // Figma-inspired Explore screen styles.
  exploreFigmaHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22, paddingTop: 5 },
  exploreFigmaEyebrow: { color: '#9A777B', fontSize: 8, letterSpacing: 1.8, fontWeight: '800', marginBottom: 8 },
  exploreFigmaTitle: { color: '#754F68', fontSize: 27, lineHeight: 33, fontFamily: 'serif', fontWeight: '600' },
  exploreFigmaSubtitle: { color: '#9B8292', fontSize: 10, marginTop: 6 },
  exploreFigmaMark: { width: 45, height: 45, borderRadius: 24, backgroundColor: '#FBE3EC', alignItems: 'center', justifyContent: 'center' },
  exploreFigmaMarkText: { color: '#C77F9E', fontSize: 26 },
  exploreFigmaSearch: { height: 49, borderWidth: 1, borderColor: '#F1E3EB', backgroundColor: '#FFF1F6', borderRadius: 14, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, marginBottom: 25 },
  exploreFigmaSearchIcon: { color: '#9B8292', fontSize: 23, marginRight: 10 },
  exploreFigmaSearchInput: { flex: 1, color: '#754F68', fontSize: 11, paddingVertical: 0 },
  exploreFigmaClear: { color: '#9B8292', fontSize: 20, paddingLeft: 8 },
  exploreFigmaSectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 13 },
  exploreFigmaSectionTitle: { color: '#754F68', fontSize: 20, fontWeight: '600', fontFamily: 'serif' },
  exploreFigmaSectionSub: { color: '#9B8292', fontSize: 9, marginTop: 4 },
  exploreFigmaCategoryRow: { paddingRight: 8, gap: 8, marginBottom: 27 },
  exploreFigmaCategory: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#F2E2EA', backgroundColor: '#FFFCFE', borderRadius: 22, paddingVertical: 10, paddingHorizontal: 13 },
  exploreFigmaCategoryActive: { backgroundColor: '#754F68', borderColor: '#754F68' },
  exploreFigmaCategoryIcon: { color: '#9B8292', fontSize: 13, marginRight: 6 },
  exploreFigmaCategoryText: { color: '#9B8292', fontSize: 10, fontWeight: '600' },
  exploreFigmaCategoryTextActive: { color: '#FFFFFF' },
  exploreFigmaCollectionHeading: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 },
  exploreFigmaCount: { color: '#9A777B', fontSize: 8, letterSpacing: 1, fontWeight: '800', backgroundColor: '#FBE3EC', borderRadius: 9, overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 7 },
  exploreFigmaGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 14 },
  exploreFigmaCard: { width: '48.5%', marginBottom: 19 },
  exploreFigmaImageWrap: { height: 165, borderRadius: 17, overflow: 'hidden', position: 'relative', backgroundColor: '#F4EAF0' },
  exploreFigmaImage: { width: '100%', height: '100%' },
  exploreFigmaHeart: { position: 'absolute', top: 9, right: 9, width: 31, height: 31, borderRadius: 17, backgroundColor: 'rgba(255,255,255,0.92)', alignItems: 'center', justifyContent: 'center' },
  exploreFigmaHeartActive: { backgroundColor: '#FFF0F0' },
  exploreFigmaHeartText: { color: '#9C718A', fontSize: 18 },
  exploreFigmaHeartTextActive: { color: '#D77F9C' },
  exploreFigmaCardCopy: { paddingTop: 9, paddingHorizontal: 2 },
  exploreFigmaCardKicker: { color: '#9A777B', fontSize: 7, letterSpacing: 1, fontWeight: '700', marginBottom: 4 },
  exploreFigmaFlowerName: { color: '#754F68', fontSize: 14, fontWeight: '600', fontFamily: 'serif' },
  exploreFigmaFlowerSubtitle: { color: '#A88E9E', fontSize: 8, marginTop: 4 },
  exploreFigmaDiscover: { color: '#754F68', fontSize: 9, fontWeight: '700', marginTop: 7 },
  exploreFigmaReset: { backgroundColor: '#754F68', borderRadius: 10, paddingHorizontal: 15, paddingVertical: 10, marginTop: 13 },
  exploreFigmaResetText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  exploreFigmaBotanist: { backgroundColor: '#754F68', borderRadius: 21, padding: 18, flexDirection: 'row', alignItems: 'center', overflow: 'hidden', marginTop: 8, marginBottom: 22 },
  exploreFigmaBotanistCopy: { flex: 1, paddingRight: 4 },
  exploreFigmaBotanistEyebrow: { color: '#F4C8D9', fontSize: 7, letterSpacing: 1.6, fontWeight: '700' },
  exploreFigmaBotanistTitle: { color: '#FFFFFF', fontSize: 19, fontFamily: 'serif', marginTop: 6 },
  exploreFigmaBotanistText: { color: '#F6DCE7', fontSize: 9, lineHeight: 14, marginTop: 5 },
  exploreFigmaBotanistButton: { backgroundColor: '#FBE3EC', borderRadius: 9, paddingHorizontal: 11, paddingVertical: 9, alignSelf: 'flex-start', marginTop: 12 },
  exploreFigmaBotanistButtonText: { color: '#85586F', fontSize: 9, fontWeight: '700' },
  exploreFigmaBotanistArt: { fontSize: 57, marginLeft: 3 },
  exploreFigmaFooter: { backgroundColor: '#FCEEF4', borderRadius: 19, padding: 20, alignItems: 'center', marginBottom: 12 },
  exploreFigmaFooterTitle: { color: '#754F68', fontSize: 17, fontFamily: 'serif', fontWeight: '600' },
  exploreFigmaFooterText: { color: '#78827C', fontSize: 9, textAlign: 'center', marginTop: 6 },


  // Soft peach-pink botanical shopping cart.
  cartScene: { position: 'relative', overflow: 'hidden', backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 22, minHeight: 560 },
  cartContent: { position: 'relative', zIndex: 2, paddingBottom: 12 },
  cartBotanicalTopLeft: { position: 'absolute', top: 4, left: -12, zIndex: 0, opacity: 0.48 },
  cartBotanicalTopRight: { position: 'absolute', top: 145, right: -12, zIndex: 0, opacity: 0.43 },
  cartBotanicalBottomLeft: { position: 'absolute', bottom: 115, left: -12, zIndex: 0, opacity: 0.45 },
  cartBotanicalBottomRight: { position: 'absolute', bottom: 12, right: -12, zIndex: 0, opacity: 0.46 },
  cartBranch: { color: '#8DA78A', fontSize: 48, lineHeight: 42 },
  cartLeaf: { color: '#8CA78A', fontSize: 21, lineHeight: 28 },
  cartPetal: { color: '#DFA0A0', fontSize: 19, lineHeight: 26 },
  cartBrandRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 27 },
  cartBrandMark: { width: 38, height: 38, borderRadius: 20, backgroundColor: '#F9DCD5', borderWidth: 1, borderColor: '#EAC7BE', alignItems: 'center', justifyContent: 'center' },
  cartBrandMarkText: { color: '#B96F79', fontSize: 23 },
  cartBrandName: { color: '#714F57', fontSize: 17, fontWeight: '700', fontFamily: 'serif' },
  cartIntro: { marginBottom: 21 },
  cartEyebrow: { color: '#B17F82', fontSize: 8, letterSpacing: 1.5, fontWeight: '800', marginBottom: 7 },
  cartTitle: { color: '#714F57', fontSize: 27, lineHeight: 33, fontWeight: '700', fontFamily: 'serif' },
  cartSubtitle: { color: '#A17F80', fontSize: 10, marginTop: 6 },
  cartItemsCard: { backgroundColor: 'rgba(255,251,248,0.92)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', overflow: 'hidden', marginBottom: 17 },
  cartProductRow: { flexDirection: 'row', alignItems: 'center', padding: 11, gap: 10 },
  cartProductBorder: { borderTopWidth: 1, borderTopColor: '#F1E4DE' },
  cartProductImage: { width: 76, height: 82, borderRadius: 11, backgroundColor: '#F3DED7' },
  cartProductCopy: { flex: 1, minWidth: 0 },
  cartProductName: { color: '#76565B', fontSize: 12, fontWeight: '800' },
  cartProductScientific: { color: '#A18483', fontSize: 8, fontStyle: 'italic', marginTop: 3 },
  cartProductPrice: { color: '#B17F82', fontSize: 8, marginTop: 5 },
  cartQuantityControls: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  cartQuantityButton: { width: 25, height: 25, borderRadius: 14, backgroundColor: '#F8E5DF', alignItems: 'center', justifyContent: 'center' },
  cartQuantityButtonText: { color: '#95656B', fontSize: 16, lineHeight: 19, fontWeight: '600' },
  cartQuantityValue: { color: '#76565B', fontSize: 11, fontWeight: '700', minWidth: 12, textAlign: 'center' },
  cartRemoveButton: { width: 25, height: 25, borderRadius: 14, backgroundColor: '#FFF0EC', alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },
  cartRemoveText: { color: '#B77B82', fontSize: 18, lineHeight: 20 },
  cartSummaryCard: { backgroundColor: 'rgba(255,251,248,0.92)', borderRadius: 16, borderWidth: 1, borderColor: '#F0DDD6', padding: 15, marginBottom: 13 },
  cartSummaryTitle: { color: '#76565B', fontSize: 15, fontWeight: '700', fontFamily: 'serif', marginBottom: 13 },
  cartSummaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  cartSummaryLabel: { color: '#A18483', fontSize: 10 },
  cartSummaryValue: { color: '#76565B', fontSize: 9, textAlign: 'right', flexShrink: 1 },
  cartSummaryDivider: { height: 1, backgroundColor: '#EEDBD3', marginTop: 14 },
  cartTotalLabel: { color: '#76565B', fontSize: 12, fontWeight: '700' },
  cartTotalValue: { color: '#76565B', fontSize: 12, fontWeight: '800' },
  cartPromoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 15 },
  cartPromoInput: { flex: 1, minHeight: 42, justifyContent: 'center', backgroundColor: 'rgba(255,251,248,0.95)', borderWidth: 1, borderColor: '#F0DDD6', borderRadius: 10, paddingHorizontal: 12 },
  cartPromoPlaceholder: { color: '#B69A98', fontSize: 9 },
  cartPromoButton: { backgroundColor: '#F8E5DF', borderRadius: 10, paddingHorizontal: 15, minHeight: 42, justifyContent: 'center' },
  cartPromoButtonText: { color: '#95656B', fontSize: 10, fontWeight: '700' },
  cartCareNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginVertical: 5 },
  cartCareIcon: { color: '#C9878D', fontSize: 17 },
  cartCareText: { color: '#A18483', fontSize: 9 },
  cartCheckoutButton: { backgroundColor: '#875D64', borderRadius: 13, paddingVertical: 15, alignItems: 'center', marginTop: 15, marginBottom: 8 },
  cartCheckoutButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  cartEmptyCard: { backgroundColor: 'rgba(255,251,248,0.92)', borderRadius: 18, borderWidth: 1, borderColor: '#F0DDD6', padding: 25, alignItems: 'center', marginTop: 8 },
  cartEmptyFlower: { fontSize: 43, marginBottom: 10 },
  cartEmptyTitle: { color: '#76565B', fontSize: 17, fontWeight: '700', fontFamily: 'serif' },
  cartEmptyText: { color: '#A18483', fontSize: 10, textAlign: 'center', lineHeight: 16, marginTop: 7 },

  // Soft botanical checkout screen.
  checkoutScene: { position: 'relative', overflow: 'hidden', backgroundColor: '#FFF0E9', marginHorizontal: -20, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20, minHeight: 600 },
  checkoutContent: { position: 'relative', zIndex: 2, paddingBottom: 12 },
  checkoutBotanicalTop: { position: 'absolute', top: 65, right: -10, opacity: 0.45 },
  checkoutBotanicalBottom: { position: 'absolute', bottom: 100, left: -10, opacity: 0.42 },
  checkoutBotanicalLeaf: { color: '#8CA78A', fontSize: 27 },
  checkoutBotanicalPetal: { color: '#DFA0A0', fontSize: 24 },
  checkoutHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 23 },
  checkoutBack: { width: 39, height: 39, borderRadius: 21, backgroundColor: 'rgba(255,251,248,0.95)', borderWidth: 1, borderColor: '#F0DCD5', alignItems: 'center', justifyContent: 'center' },
  checkoutBackText: { color: '#91666B', fontSize: 30, lineHeight: 33 },
  checkoutHeaderTitle: { color: '#714F57', fontSize: 21, fontWeight: '700', fontFamily: 'serif' },
  checkoutCount: { width: 38, height: 38, borderRadius: 20, backgroundColor: '#F9DCD5', alignItems: 'center', justifyContent: 'center' },
  checkoutCountText: { color: '#95656B', fontSize: 12, fontWeight: '800' },
  checkoutEyebrow: { color: '#B17F82', fontSize: 8, letterSpacing: 1.5, fontWeight: '800', marginBottom: 7 },
  checkoutMainTitle: { color: '#714F57', fontSize: 26, fontWeight: '700', fontFamily: 'serif' },
  checkoutSubTitle: { color: '#A18483', fontSize: 10, lineHeight: 16, marginTop: 6, marginBottom: 19 },
  checkoutItemsCard: { backgroundColor: 'rgba(255,251,248,0.95)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginBottom: 14 },
  checkoutCardTitle: { color: '#76565B', fontSize: 14, fontWeight: '800', fontFamily: 'serif', marginBottom: 6 },
  checkoutMuted: { color: '#A18483', fontSize: 9, lineHeight: 14 },
  checkoutItemRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 10, marginTop: 8, borderTopWidth: 1, borderTopColor: '#F1E4DE', gap: 10 },
  checkoutItemBorder: { borderTopWidth: 1 },
  checkoutItemImage: { width: 58, height: 60, borderRadius: 10, backgroundColor: '#F3DED7' },
  checkoutItemCopy: { flex: 1 },
  checkoutItemName: { color: '#76565B', fontSize: 11, fontWeight: '800' },
  checkoutItemMeta: { color: '#A18483', fontSize: 8, marginTop: 4 },
  checkoutItemArrow: { color: '#B4777F', fontSize: 24 },
  checkoutFormCard: { backgroundColor: 'rgba(255,251,248,0.95)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 14, marginBottom: 13 },
  checkoutTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  checkoutTitleIcon: { color: '#B4777F', fontSize: 24, marginLeft: 10 },
  checkoutFieldLabel: { color: '#76565B', fontSize: 9, fontWeight: '800', marginTop: 13, marginBottom: 7 },
  checkoutNewInput: { minHeight: 44, borderRadius: 10, borderWidth: 1, borderColor: '#F0DDD6', backgroundColor: '#FFF8F4', paddingHorizontal: 11, paddingVertical: 10, color: '#76565B', fontSize: 10 },
  checkoutNewNote: { minHeight: 78, textAlignVertical: 'top', marginTop: 10 },
  checkoutNewOption: { flexDirection: 'row', alignItems: 'center', padding: 11, borderRadius: 11, borderWidth: 1, borderColor: '#F0DDD6', marginTop: 9, backgroundColor: '#FFF8F4' },
  checkoutNewOptionSelected: { borderColor: '#C9878D', backgroundColor: '#FBEAE4' },
  checkoutNewOptionIcon: { fontSize: 17, marginRight: 10 },
  checkoutNewOptionText: { color: '#76565B', fontSize: 10, fontWeight: '700', flex: 1 },
  checkoutNewRadio: { color: '#B4777F', fontSize: 14 },
  checkoutPaymentNote: { color: '#A18483', fontSize: 8, lineHeight: 13, marginTop: 11 },
  checkoutSummaryCard: { backgroundColor: 'rgba(255,251,248,0.96)', borderRadius: 17, borderWidth: 1, borderColor: '#F0DDD6', padding: 15, marginBottom: 13 },
  checkoutSummaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  checkoutSummaryValue: { color: '#76565B', fontSize: 10, fontWeight: '700' },
  checkoutSummaryDivider: { height: 1, backgroundColor: '#EEDBD3', marginTop: 13 },
  checkoutSummaryTotal: { color: '#76565B', fontSize: 12, fontWeight: '800' },
  checkoutSummaryPending: { color: '#B4777F', fontSize: 9, fontWeight: '800' },
  checkoutPlaceOrder: { backgroundColor: '#875D64', borderRadius: 13, paddingVertical: 15, alignItems: 'center', marginTop: 3, marginBottom: 8 },
  checkoutPlaceOrderDisabled: { opacity: 0.45 },
  checkoutPlaceOrderText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  checkoutSecure: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 9 },
  checkoutSecureIcon: { color: '#C9878D', fontSize: 15 },
  checkoutSecureText: { color: '#A18483', fontSize: 8 },

});
