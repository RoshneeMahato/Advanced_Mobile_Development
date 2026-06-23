import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const Camping = () => {
  const router = useRouter();

  return (
    <ScrollView style={{ flex: 1, padding: 15, backgroundColor: "white" }}>
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          marginBottom: 10,
          textAlign: "center",
        }}
      >
        Camping Adventures in New Zealand
      </Text>

      <Image
        source={require("../assets/images/beach.jpg")}
        style={{
          width: "100%",
          height: 200,
          borderRadius: 10,
          marginBottom: 15,
        }}
      />

      <Text style={{ fontSize: 16, marginBottom: 15, lineHeight: 22 }}>
        Explore New Zealand's most stunning spots for camping. Whether by the
        beach, in the mountains, or near hidden coves, here are some great
        camping locations with prices:
      </Text>

      {/* Piha Camping */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/piha.webp")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Piha – Camp near the famous black sand beach and enjoy great surf.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $18 / per person / per night
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Piha Camping", price: 18 },
              })
            }
          >
            <Text style={{ color: "white", textAlign: "center" }}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Mount Maunganui Camping */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/Mount.jpeg")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Mount Maunganui – Camp near lively beaches with cafes and surf.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $22 / per person / per night
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Mount Maunganui Camping", price: 22 },
              })
            }
          >
            <Text style={{ color: "white", textAlign: "center" }}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Cathedral Cove Camping */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/cathedral.webp")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Cathedral Cove – Camp by crystal-clear waters and natural arches.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $25 / per person / per night
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Cathedral Cove Camping", price: 25 },
              })
            }
          >
            <Text style={{ color: "white", textAlign: "center" }}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default Camping;
