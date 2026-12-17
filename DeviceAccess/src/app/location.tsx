// 1.1 IMPORTS SECTION
import * as Location from "expo-location";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
    // 2.1 STATE SECTION
    const [location, setLocation] = useState<Location.LocationObject | null>(null);

    // 2.2 FUNCTION SECTION
    async function getLocation() {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
            alert("Permission denied");
            return;
        }
        const currentLocation = await Location.getCurrentPositionAsync({});
        setLocation(currentLocation);
    }

    // 2.3 MAIN RENDER SECTION
    return (
        // 3.1 MAIN VIEW COMPONENT
        <View style={styles.container}>
            {/* 4.1 PAGE TITLE */}
            <Text style={styles.title}>Location / GPS</Text>

            {/* 4.2 GET LOCATION BUTTON */}
            <Pressable style={styles.button} onPress={getLocation}>
                <Text style={styles.buttonText}>Ambil Lokasi</Text>
            </Pressable>

            {/* 4.3 LOCATION RESULTS (IF ANY) */}
            {location && (
                <View style={styles.result}>
                    <Text style={styles.label}>Latitude</Text>
                    <Text style={styles.value}>{location.coords.latitude}</Text>

                    <Text style={styles.label}>Longitude</Text>
                    <Text style={styles.value}>{location.coords.longitude}</Text>

                    <Text style={styles.label}>Accuracy</Text>
                    <Text style={styles.value}>{location.coords.accuracy} meter</Text>
                </View>
            )}
        </View>
    );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },
    title: { fontSize: 24, fontWeight: "800", marginBottom: 16 },
    button: { backgroundColor: "#222", padding: 14, borderRadius: 10, alignItems: "center" },
    buttonText: { color: "#fff", fontWeight: "700" },
    result: { marginTop: 24, padding: 16, backgroundColor: "#e8e8e8", borderRadius: 10 },
    label: { fontSize: 12, color: "#666", marginTop: 8 },
    value: { fontSize: 16, fontWeight: "700" },
});