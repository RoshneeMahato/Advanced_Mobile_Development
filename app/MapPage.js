import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Dimensions, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapPage() {
  const router = useRouter();
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [locationText, setLocationText] = useState("Fetching location...");
  const [errorMsg, setErrorMsg] = useState("");

  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        setLocationText("");
        return;
      }

      let { coords } = await Location.getCurrentPositionAsync({});
      if (coords) {
        const { latitude, longitude } = coords;
        setLatitude(latitude);
        setLongitude(longitude);

        // Show coordinates by default
        setLocationText(`Latitude: ${latitude.toFixed(6)}, Longitude: ${longitude.toFixed(6)}`);

        // Try reverse geocoding if internet available
        try {
          let response = await Location.reverseGeocodeAsync({ latitude, longitude });
          if (response.length > 0) {
            const place = response[0];
            setLocationText(`You are in ${place.city || "Unknown city"}, ${place.region || "Unknown region"}, ${place.country || "Unknown country"}`);
          }
        } catch (geoError) {
          console.log("Reverse geocoding failed:", geoError);
          // Keep the coordinate text if geocoding fails
        }
      }
    } catch (err) {
      setErrorMsg("Unable to get location");
      setLocationText("");
      console.log("Location error:", err);
    }
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  return (
    <ImageBackground
      source={require("../assets/images/nz.jpeg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Current Location</Text>

        {errorMsg ? (
          <Text style={{ color: "red", marginBottom: 10 }}>{errorMsg}</Text>
        ) : (
          <Text style={styles.locationText}>{locationText}</Text>
        )}

        {/* Map view */}
        {latitude && longitude ? (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: latitude,
              longitude: longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker
              coordinate={{ latitude: latitude, longitude: longitude }}
              title="You are here"
            />
          </MapView>
        ) : (
          <View style={styles.mapPlaceholder}>
            <Text>Loading map...</Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/Home')}
        >
          <Text style={styles.buttonText}>Go Back Home</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.3)",
    padding: 20,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    marginBottom: 20,
    color: "black",
    textAlign: "center",
  },
  locationText: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 10,
    backgroundColor: "rgba(255,255,255,0.7)",
    padding: 10,
    borderRadius: 5,
    width: "100%",
  },
  map: {
    width: Dimensions.get("window").width - 40,
    height: 300,
    marginVertical: 20,
  },
  mapPlaceholder: {
    width: Dimensions.get("window").width - 40,
    height: 300,
    marginVertical: 20,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "green",
    padding: 15,
    alignItems: "center",
    width: "90%",
    marginTop: 20,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 25,
    color: "white",
    fontWeight: "bold",
  },
});