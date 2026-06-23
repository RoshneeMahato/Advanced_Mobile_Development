import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import NetInfo from "@react-native-community/netinfo";
import { useLocalSearchParams, useRouter } from "expo-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Alert,
  ImageBackground,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db } from "../firebase";

const Booking = () => {
  const { activity, price } = useLocalSearchParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [people, setPeople] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  // Sync offline bookings
  const syncOfflineBookings = async () => {
    try {
      const state = await NetInfo.fetch();
      if (state.isConnected) {
        const stored = await AsyncStorage.getItem("offlineBookings");
        if (stored) {
          const bookingsArray = JSON.parse(stored);
          for (const booking of bookingsArray) {
            await addDoc(collection(db, "bookings"), booking);
          }
          await AsyncStorage.removeItem("offlineBookings");
          console.log("Offline bookings synced successfully!");
        }
      }
    } catch (error) {
      console.log("Error syncing offline bookings: ", error);
    }
  };

  useEffect(() => {
    syncOfflineBookings();
  }, []);

  // Save booking offline
  const saveOfflineBooking = async (booking) => {
    try {
      const existingBookings = await AsyncStorage.getItem("offlineBookings");
      let bookingsArray = existingBookings ? JSON.parse(existingBookings) : [];
      bookingsArray.push(booking);
      await AsyncStorage.setItem("offlineBookings", JSON.stringify(bookingsArray));
      Alert.alert(
        "Saved Offline",
        "Booking saved locally. It will sync when online."
      );
    } catch (error) {
      console.log("AsyncStorage error: ", error);
    }
  };

  // Handle booking submission
  const handleBooking = async () => {
    if (!name || !people) {
      Alert.alert("Validation Error", "Please fill all fields.");
      return;
    }

    const totalPrice = Number(price) * Number(people);
    const user = auth.currentUser;

    const bookingData = {
      activity,
      name,
      people,
      date: date.toISOString(),
      totalPrice,
      email: user ? user.email : "offline@example.com",
      createdAt: serverTimestamp(),
    };

    try {
      // Try saving to Firestore
      await addDoc(collection(db, "bookings"), bookingData);
      console.log("Booking saved online");
    } catch (error) {
      console.log("Firebase error, saving offline: ", error);
      await saveOfflineBooking(bookingData);
    }

    // Navigate to Payment page with booking data
    router.push({
      pathname: "/Payment",
      params: { ...bookingData },
    });
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === "ios");
    setDate(currentDate);
  };

  return (
    <ImageBackground
      source={require("../assets/images/nz.jpeg")}
      resizeMode="cover"
      style={{ flex: 1 }}
    >
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <View
          style={{
            backgroundColor: "rgba(255,255,255,0.9)",
            padding: 15,
            borderRadius: 10,
          }}
        >
          <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 }}>
            Booking Page
          </Text>

          <Text style={{ fontSize: 18, marginBottom: 15, textAlign: "center" }}>
            You are booking: <Text style={{ fontWeight: "bold" }}>{activity}</Text>
          </Text>

          <Text style={{ fontSize: 16, marginBottom: 5 }}>Your Name</Text>
          <TextInput
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            style={{
              borderWidth: 1,
              borderColor: "gray",
              padding: 10,
              marginBottom: 15,
              borderRadius: 5,
              backgroundColor: "white",
            }}
          />

          <Text style={{ fontSize: 16, marginBottom: 5 }}>Preferred Date</Text>
          <TouchableOpacity
            onPress={() => setShowPicker(true)}
            style={{
              borderWidth: 1,
              borderColor: "gray",
              padding: 10,
              marginBottom: 15,
              borderRadius: 5,
              backgroundColor: "white",
            }}
          >
            <Text>{date.toDateString()}</Text>
          </TouchableOpacity>

          {showPicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onChange}
            />
          )}

          <Text style={{ fontSize: 16, marginBottom: 5 }}>Number of People</Text>
          <TextInput
            placeholder="e.g. 2"
            value={people}
            onChangeText={setPeople}
            keyboardType="numeric"
            style={{
              borderWidth: 1,
              borderColor: "gray",
              padding: 10,
              marginBottom: 15,
              borderRadius: 5,
              backgroundColor: "white",
            }}
          />

          {people ? (
            <Text style={{ fontSize: 16, fontWeight: "bold", marginBottom: 15 }}>
              Total Price: ${Number(price) * Number(people)}
            </Text>
          ) : null}

          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 15, borderRadius: 5 }}
            onPress={handleBooking}
          >
            <Text style={{ color: "white", fontSize: 18, textAlign: "center" }}>
              Proceed to Payment
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Booking;
