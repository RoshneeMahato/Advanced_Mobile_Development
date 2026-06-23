import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const Nightlife = () => {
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
        Nightlife in New Zealand
      </Text>

      <Image
        source={require("../assets/images/nightlife.jpeg")}
        style={{
          width: "100%",
          height: 200,
          borderRadius: 10,
          marginBottom: 15,
        }}
      />

      <Text style={{ fontSize: 16, marginBottom: 15, lineHeight: 22 }}>
        Whether it’s vibrant bars, live music, or cultural performances, New
        Zealand comes alive at night. Discover the top nightlife spots below:
      </Text>

      {/* Auckland */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/auckland.webp")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Auckland – Rooftop bars, live music, and the famous Viaduct Harbour.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $60 per person
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Auckland Nightlife", price: 60 },
              })
            }
          >
            <Text style={{ color: "white", textAlign: "center" }}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Queenstown */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/queenstown.webp")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Queenstown – A mix of cozy pubs and energetic nightclubs with mountain views.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $75 per person
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Queenstown Nightlife", price: 75 },
              })
            }
          >
            <Text style={{ color: "white", textAlign: "center" }}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Christchurch */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/christchurch.webp")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Christchurch – Modern bars, live music venues, and a lively city center nightlife.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $50 per person
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Christchurch Nightlife", price: 50 },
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

export default Nightlife;
