import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const Adventure = () => {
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
        Adventure in New Zealand
      </Text>

      <Image
        source={require("../assets/images/R.jpeg")}
        style={{
          width: "100%",
          height: 200,
          borderRadius: 10,
          marginBottom: 15,
        }}
      />

      <Text style={{ fontSize: 16, marginBottom: 15, lineHeight: 22 }}>
        New Zealand is the adventure capital of the world. From skydiving to
        white-water rafting, there’s no shortage of adrenaline-pumping
        activities. Explore some of the top adventures below:
      </Text>

      {/* Skydiving */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/skydiving.jpg")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Skydiving – Jump over Lake Taupo with breathtaking views.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $250 per person
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Skydiving", price: 250 },
              })
            }
          >
            <Text style={{ color: "white", textAlign: "center" }}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bungee */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/bungjumping.jpg")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            Bungee Jumping – Experience adrenaline at Kawarau Bridge in Queenstown.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $180 per person
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "Bungee Jumping", price: 180 },
              })
            }
          >
            <Text style={{ color: "white", textAlign: "center" }}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Rafting */}
      <View style={{ marginBottom: 15, flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../assets/images/rafting.jpeg")}
          style={{ width: 100, height: 80, borderRadius: 8, marginRight: 10 }}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 14, marginBottom: 5 }}>
            White-water Rafting – Challenge the rapids in Rotorua.
          </Text>
          <Text style={{ fontSize: 14, fontWeight: "bold", marginBottom: 5 }}>
            Price: $120 per person
          </Text>
          <TouchableOpacity
            style={{ backgroundColor: "green", padding: 8, borderRadius: 5 }}
            onPress={() =>
              router.push({
                pathname: "/Booking",
                params: { activity: "White-water Rafting", price: 120 },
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

export default Adventure;
