import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu Codelab Praktikum</Text>

      {/* Tombol Codelab 2 */}
      <Link href="/codelab2" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>👉 Buka Codelab 2</Text>
        </TouchableOpacity>
      </Link>
    
      {/* Tombol Codelab 3 */}
      <Link href="/codelab3" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>👉 Buka Codelab 3</Text>
        </TouchableOpacity>
      </Link>

      {/* Tombol Codelab 4 */}
      <Link href="/codelab4" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>👉 Buka Codelab 4</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f4f5",
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "bold",
  },
});