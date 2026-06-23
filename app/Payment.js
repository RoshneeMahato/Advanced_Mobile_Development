import * as FileSystem from "expo-file-system";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import { useRef, useState } from "react";
import {
  Alert,
  ImageBackground,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";

const Payment = () => {
  const { activity, name, people, totalPrice, date, email } = useLocalSearchParams();
  const router = useRouter();
  const qrRef = useRef(null);

  // Card fields
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [paid, setPaid] = useState(false); // whether payment is submitted

  // Unique Booking ID
  const bookingId = Math.random().toString(36).substring(2, 8).toUpperCase();

  const handlePayment = () => {
    // Basic validation
    if (!cardName || !cardNumber || !expiry || !cvc) {
      Alert.alert("Validation Error", "Please fill all card details.");
      return;
    }
    if (cardNumber.length < 16) {
      Alert.alert("Validation Error", "Card number must be 16 digits.");
      return;
    }
    if (cvc.length < 3) {
      Alert.alert("Validation Error", "CVC must be 3 digits.");
      return;
    }

    // Payment simulated
    setPaid(true);
    Alert.alert("Payment Successful", "Your booking is confirmed!");
  };

  const shareQRCode = async () => {
    if (!qrRef.current) return;

    qrRef.current.toDataURL(async (data) => {
      try {
        const fileUri = FileSystem.cacheDirectory + "bookingQRCode.png";
        await FileSystem.writeAsStringAsync(fileUri, data, { encoding: FileSystem.EncodingType.Base64 });
        await Sharing.shareAsync(fileUri);
      } catch (error) {
        Alert.alert("Error", "QR sharing failed. You can still view the QR code here.");
        console.log(error);
      }
    });
  };

  // Booking details for QR (clean format)
  const bookingDetails = `
 Your Booking Details 
--------------------------
Booking ID: ${bookingId}
Activity: ${activity}
Name: ${name}
People: ${people}
Date: ${new Date(date).toDateString()}
Price: $${totalPrice}
`;

  return (
    <ImageBackground
      source={require("../assets/images/nz.jpeg")}
      resizeMode="cover"
      style={{ flex: 1 }}
    >
      <ScrollView style={{ flex: 1, padding: 20 }}>
        <View style={{ backgroundColor: "rgba(255,255,255,0.9)", padding: 15, borderRadius: 10 }}>
          <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center", marginBottom: 20 }}>
            Payment Page
          </Text>

          {!paid ? (
            <>
              {/* Card Inputs */}
              <Text style={{ fontSize: 16, marginBottom: 5 }}>Cardholder Name</Text>
              <TextInput
                placeholder="John Doe"
                value={cardName}
                onChangeText={setCardName}
                style={{ borderWidth: 1, borderColor: "gray", padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: "white" }}
              />

              <Text style={{ fontSize: 16, marginBottom: 5 }}>Card Number</Text>
              <TextInput
                placeholder="1234123412341234"
                value={cardNumber}
                onChangeText={setCardNumber}
                keyboardType="numeric"
                maxLength={16}
                style={{ borderWidth: 1, borderColor: "gray", padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: "white" }}
              />

              <Text style={{ fontSize: 16, marginBottom: 5 }}>Expiry (MM/YY)</Text>
              <TextInput
                placeholder="12/25"
                value={expiry}
                onChangeText={setExpiry}
                maxLength={5}
                style={{ borderWidth: 1, borderColor: "gray", padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: "white" }}
              />

              <Text style={{ fontSize: 16, marginBottom: 5 }}>CVC</Text>
              <TextInput
                placeholder="123"
                value={cvc}
                onChangeText={setCvc}
                keyboardType="numeric"
                maxLength={3}
                style={{ borderWidth: 1, borderColor: "gray", padding: 10, marginBottom: 15, borderRadius: 5, backgroundColor: "white" }}
              />

              <TouchableOpacity
                style={{ backgroundColor: "green", padding: 15, borderRadius: 5, marginTop: 10 }}
                onPress={handlePayment}
              >
                <Text style={{ color: "white", fontSize: 18, textAlign: "center" }}>Pay Now</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {/* Booking Summary */}
              <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10, textAlign: "center" }}>
                🎉 Booking Confirmed 🎉
              </Text>

              <Text style={{ fontSize: 16, marginBottom: 5 }}>
                Booking ID: <Text style={{ fontWeight: "bold" }}>{bookingId}</Text>
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 5 }}>
                Activity: <Text style={{ fontWeight: "bold" }}>{activity}</Text>
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 5 }}>
                Name: <Text style={{ fontWeight: "bold" }}>{name}</Text>
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 5 }}>
                People: <Text style={{ fontWeight: "bold" }}>{people}</Text>
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 5 }}>
                Date: <Text style={{ fontWeight: "bold" }}>{new Date(date).toDateString()}</Text>
              </Text>
              <Text style={{ fontSize: 16, marginBottom: 15 }}>
                Total Price: <Text style={{ fontWeight: "bold" }}>${totalPrice}</Text>
              </Text>

              {/* QR Code */}
              <View style={{ alignItems: "center", marginVertical: 20 }}>
                <QRCode
                  value={bookingDetails}
                  size={200}
                  getRef={qrRef}
                />
              </View>

              <TouchableOpacity
                style={{ backgroundColor: "green", padding: 15, borderRadius: 5, marginBottom: 10 }}
                onPress={shareQRCode}
              >
                <Text style={{ color: "white", fontSize: 18, textAlign: "center" }}>Share QR Code</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{ backgroundColor: "gray", padding: 15, borderRadius: 5 }}
                onPress={() => router.push("/Home")}
              >
                <Text style={{ color: "white", fontSize: 18, textAlign: "center" }}>Go Home</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Payment;
