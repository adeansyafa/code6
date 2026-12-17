/*
TABLE OF CONTENTS
1.1 IMPORTS SECTION
1.2 EXPORT DEFAULT FUNCTION
    2.1 STATE SECTION
    2.2 FUNCTION SECTION
    2.3 MAIN RENDER SECTION
3.1 MAIN VIEW COMPONENT
4.1 PAGE TITLE
4.2 CAMERA PREVIEW
4.3 CAMERA CONTROLS
    5.1 SWITCH CAMERA BUTTON
    5.2 TAKE PICTURE BUTTON
4.4 CAPTURED PHOTO
1.3 STYLESHEET SECTION
*/

// 1.1 IMPORTS SECTION
import {
    CameraView,
    useCameraPermissions,
} from "expo-camera";
import { useRef, useState } from "react";
import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {

    // 2.1 STATE SECTION
    const [permission, requestPermission] = useCameraPermissions();

    const [facing, setFacing] = useState<"back" | "front">("back");

    const [photoUri, setPhotoUri] = useState<string | null>(null);

    const [errorMessage, setErrorMessage] = useState("");

    const cameraRef = useRef<CameraView | null>(null);

    // 2.2 FUNCTION SECTION

    // Mengganti kamera depan dan belakang
    const toggleCameraFacing = () => {
        setFacing((current) =>
            current === "back" ? "front" : "back"
        );
    };

    // Mengambil foto menggunakan kamera
    const takePicture = async () => {
        try {
            setErrorMessage("");

            if (cameraRef.current === null) {
                return;
            }

            const photo = await cameraRef.current.takePictureAsync({
                quality: 0.7,
            });

            if (photo?.uri) {
                setPhotoUri(photo.uri);
            }
        } catch (error) {
            setErrorMessage("Gagal mengambil foto.");
            console.error("Camera error:", error);
        }
    };

    // 2.3 MAIN RENDER SECTION

    // Menunggu informasi izin kamera
    if (!permission) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" />
                <Text>Memeriksa izin kamera...</Text>
            </View>
        );
    }

    // Menampilkan permintaan izin jika belum diberikan
    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Text style={styles.title}>Camera Access</Text>

                <Text style={styles.subtitle}>
                    Aplikasi membutuhkan izin kamera untuk mengambil foto.
                </Text>

                <Pressable
                    style={styles.button}
                    onPress={requestPermission}
                >
                    <Text style={styles.buttonText}>
                        Izinkan Kamera
                    </Text>
                </Pressable>

                {!permission.canAskAgain && (
                    <Text style={styles.error}>
                        Izin tidak dapat diminta kembali. Aktifkan izin kamera
                        melalui pengaturan perangkat.
                    </Text>
                )}
            </View>
        );
    }

    // Menampilkan kamera setelah izin diberikan
    return (
        // 3.1 MAIN VIEW COMPONENT
        <ScrollView contentContainerStyle={styles.container}>

            {/* 4.1 PAGE TITLE */}
            <Text style={styles.title}>Camera Access</Text>

            <Text style={styles.subtitle}>
                Gunakan kamera perangkat untuk mengambil foto.
            </Text>

            {/* 4.2 CAMERA PREVIEW */}
            <View style={styles.cameraContainer}>
                <CameraView
                    ref={cameraRef}
                    style={styles.camera}
                    facing={facing}
                />
            </View>

            {/* 4.3 CAMERA CONTROLS */}
            <View style={styles.controls}>

                {/* 5.1 SWITCH CAMERA BUTTON */}
                <Pressable
                    style={styles.button}
                    onPress={toggleCameraFacing}
                >
                    <Text style={styles.buttonText}>
                        Ganti Kamera
                    </Text>
                </Pressable>

                {/* 5.2 TAKE PICTURE BUTTON */}
                <Pressable
                    style={styles.captureButton}
                    onPress={takePicture}
                >
                    <Text style={styles.buttonText}>
                        Ambil Foto
                    </Text>
                </Pressable>

            </View>

            {errorMessage !== "" && (
                <Text style={styles.error}>{errorMessage}</Text>
            )}

            {/* 4.4 CAPTURED PHOTO */}
            {photoUri !== null && (
                <View style={styles.photoContainer}>
                    <Text style={styles.photoTitle}>
                        Hasil Foto
                    </Text>

                    <Image
                        source={{ uri: photoUri }}
                        style={styles.photo}
                        resizeMode="contain"
                    />

                    <Text style={styles.photoUri}>
                        {photoUri}
                    </Text>
                </View>
            )}

        </ScrollView>
    );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        backgroundColor: "#fff",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
    },
    permissionContainer: {
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: "#666",
        marginBottom: 20,
    },
    cameraContainer: {
        width: "100%",
        height: 400,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#222",
    },
    camera: {
        flex: 1,
    },
    controls: {
        flexDirection: "row",
        gap: 10,
        marginTop: 16,
    },
    button: {
        flex: 1,
        backgroundColor: "#222",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    captureButton: {
        flex: 1,
        backgroundColor: "#1976D2",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
        textAlign: "center",
    },
    photoContainer: {
        marginTop: 24,
        padding: 16,
        backgroundColor: "#f1f1f1",
        borderRadius: 12,
    },
    photoTitle: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
    },
    photo: {
        width: "100%",
        height: 300,
        borderRadius: 8,
        backgroundColor: "#ddd",
    },
    photoUri: {
        fontSize: 11,
        color: "#666",
        marginTop: 10,
    },
    error: {
        color: "red",
        marginTop: 12,
    },
});