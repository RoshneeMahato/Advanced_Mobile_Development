import { useRouter } from 'expo-router';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/nz.jpeg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center", // centers content vertically
          backgroundColor: "rgba(255,255,255,0.3)", // optional: semi-transparent overlay for readability
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 50,
            textAlign: "center",
            fontWeight: "bold",
            marginBottom: 20,
            color: "black",
          }}
        >
          Welcome to New Zealand Travel Guide
        </Text>

        <TouchableOpacity
          style={{
            backgroundColor: "green",
            padding: 30,
            alignItems: "center",
            width: "90%",
            marginTop: 20,
          }}
          onPress={() => router.push('/Categories')}
        >
          <Text
            style={{
              fontSize: 25,
              color: "white",
            }}
          >
            DiscoverNz
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
  style={{
    backgroundColor: "green",
    padding: 30,
    alignItems: "center",
    width: "90%",
    marginTop: 20,
  }}
  onPress={() => router.push('/MapPage')}
>
  <Text style={{ fontSize: 20, color: "white" }}>See My Location</Text>
</TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({});
