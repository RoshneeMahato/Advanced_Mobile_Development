import React from "react";
import { StyleSheet, Text, TouchableOpacity, Image, View } from "react-native";

import colors from "../config/colors";

function AppButton({ title, onPress, color = "primary", imageSource }) {
    return (
    <TouchableOpacity
    style={[styles.button, { backgroundColor: colors[color] }]}
    onPress={onPress}
    >
    <View style={styles.content}>
    {imageSource && <Image source={imageSource} style={styles.image} />}
    <Text style={styles.text}>{title}</Text>
    </View>
    </TouchableOpacity>
    
    );
}

const styles = StyleSheet.create({
    button: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    width: "100%",
    marginVertical: 10,
},
text: {
    color: colors.white,
    fontSize: 18,
    textTransform: "uppercase",
    fontWeight: "bold",
},
image: {
    width: 24,
    height: 24,
    resizeMode: "contain",
},
content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
},
});

export default AppButton;