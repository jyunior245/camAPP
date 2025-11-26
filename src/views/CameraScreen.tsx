import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { CameraView } from "expo-camera";
import { useCameraViewModel } from "../viewmodel/useCameraViewModel";

export default function CameraScreen({ navigation, route }: any) {
    const { setPhotos } = route.params;

    const vm = useCameraViewModel((photo) => {
        setPhotos((prev: any) => [photo, ...prev]);
        navigation.navigate("Gallery");
    });

    if (!vm.permission) return <View />;

    if (!vm.permission.granted) {
        return (<View style={styles.center}> <Text>Permissão de câmera necessária</Text> <TouchableOpacity onPress={vm.requestPermission}> <Text>Conceder</Text> </TouchableOpacity> </View>
        );
    }

    if (!vm.locationGranted) {
        return (<View style={styles.center}> <Text>Permissão de localização necessária</Text> </View>
        );
    }

    return (<View style={styles.container}> <CameraView
        ref={vm.cameraRef}
        style={styles.camera}
        facing={vm.facing}
    />
        <View style={styles.controls}>
            <TouchableOpacity style={styles.button} onPress={vm.toggleCameraFacing}>
                <Text style={styles.text}>Trocar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={vm.capturePhoto}>
                <Text style={styles.text}>Capturar</Text>
            </TouchableOpacity>
        </View>
    </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    camera: { flex: 1 },
    controls: {
        position: "absolute",
        bottom: 20,
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-evenly",
    },
    button: {
        backgroundColor: "rgba(0,0,0,0.6)",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 10,
    },
    text: { color: "white", fontWeight: "bold" },
});
