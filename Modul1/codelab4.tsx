import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function Codelab4() {
    return (
        <View style={styles.container}>
            <View style={styles.card}>

                <Ionicons
                    name="information-circle"
                    size={40}
                    color="blue"
                />

                <Text style={styles.title}>
                    Hello World
                </Text>

                <TextInput
                    placeholder="Eyeo whats up gess.."
                    style={styles.input}
                />

                <Pressable style={styles.button}>
                    <Ionicons
                        name="hand-left"
                        size={20}
                        color="white"
                    />

                    <Text style={styles.buttonText}>
                        Click Me
                    </Text>
                </Pressable>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000000ff",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    card: {
        width: "100%",
        maxWidth: 350,
        backgroundColor: "white",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "red",
        marginBottom: 20,
        textAlign: "center",
    },

    input: {
        width: "100%",
        borderWidth: 2,
        borderColor: "blue",
        backgroundColor: "white",
        padding: 10,
        borderRadius: 10,
        marginBottom: 20,
    },

    button: {
        width: "100%",
        backgroundColor: "#2563eb",
        padding: 12,
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
    },
});