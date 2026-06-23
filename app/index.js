import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Google from "expo-auth-session/providers/google";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { addDoc, collection } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Alert, ImageBackground, StyleSheet, View } from "react-native";
import AppButton from "../components/AppButton";
import AppTextInput from "../components/AppTextInput";
import Screen from "../components/Screen";
import { auth, db } from "../firebase";

const LoginScreen = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Configure Google Sign-In
  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: "541401634618-5eve922qk1mgvjj3ou3ibt3eu6o7h3eo.apps.googleusercontent.com",
 // Your Android Client ID
    scopes: ["profile", "email"],
  });

  useEffect(() => {
    // Auto-fill stored credentials
    const loadCredentials = async () => {
      try {
        const stored = await AsyncStorage.getItem("offlineCredentials");
        if (stored) {
          const { email: savedEmail, password: savedPassword } = JSON.parse(stored);
          setEmail(savedEmail);
          setPassword(savedPassword);
        }
      } catch (error) {
        console.log("Error loading stored credentials:", error);
      }
    };
    loadCredentials();
  }, []);

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      console.log("Google Auth Success:", authentication);
      // You can save user info here
      router.replace("/Home");
    }
  }, [response]);

  const createUser = async () => {
    if (!email || !password) {
      alert("Please fill email and password");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await addDoc(collection(db, "users"), {
        name: email.split("@")[0],
        email,
        password,
        createdAt: new Date(),
        uid: userCredential.user.uid,
      });
      await AsyncStorage.setItem("offlineCredentials", JSON.stringify({ email, password }));
      router.replace("/Home");
    } catch (error) {
      alert(error.message);
    }
  };

  const signInUser = async () => {
    if (!email || !password) {
      alert("Please fill email and password");
      return;
    }
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      await AsyncStorage.setItem("offlineCredentials", JSON.stringify({ email, password }));
      router.replace("/Home");
    } catch (error) {
      console.log("Online login failed:", error.message);
      const stored = await AsyncStorage.getItem("offlineCredentials");
      if (stored) {
        const { email: storedEmail, password: storedPassword } = JSON.parse(stored);
        if (storedEmail === email && storedPassword === password) {
          Alert.alert("Offline Login", "Logged in successfully!");
          router.replace("/Home");
        } else {
          Alert.alert("Offline login failed", "Credentials do not match stored data");
        }
      } else {
        Alert.alert("Offline login failed", "No stored credentials available");
      }
    }
  };

  const signInWithGoogle = () => {
    promptAsync(); // Launch Google Sign-In
  };

  return (
    <Screen style={{ flex: 1 }}>
      <ImageBackground
        source={require("../assets/images/nz.jpeg")}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.form}>
          <AppTextInput placeholder="Enter your email" icon="email" value={email} onChangeText={setEmail} />
          <AppTextInput
            placeholder="Enter your password"
            icon="lock"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          <AppButton title="LOGIN" onPress={signInUser} />
          <AppButton title="REGISTER" onPress={createUser} />
          <AppButton title="Sign in with Google" onPress={signInWithGoogle} />
        </View>
      </ImageBackground>
    </Screen>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  form: {
    gap: 12,
  },
});
