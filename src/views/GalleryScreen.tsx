import { FlatList, Text, View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { useGalleryViewModel } from "../viewmodel/useGalleryViewModel";

export default function GalleryScreen({ route }: any) {
    const { photos } = route.params;
    const vm = useGalleryViewModel(photos);

    return (<View style={styles.listSection}>
        <FlatList
            data={vm.orderedPhotos}
            keyExtractor={(item) => `${item.timestamp}-${item.uri}`}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (<View style={styles.itemRow}>
                <Image source={{ uri: item.uri }} style={styles.thumb} />
                <View style={styles.itemTextBlock}>
                    <Text style={styles.itemTitle}>Foto</Text>
                    <Text style={styles.itemCoords}>
                        {item.latitude != null && item.longitude != null
                            ? `Lat: ${item.latitude.toFixed(6)}  Lon: ${item.longitude.toFixed(6)}`
                            : "Sem localização"}
                    </Text>
                </View>
            </View>
            )}
        />
    </View>
    );
}

const styles = StyleSheet.create({
    listSection: { flex: 1, backgroundColor: "#f5f5f5" },
    listContent: { padding: 12, gap: 12 },
    itemRow: {
        flexDirection: "row",
        backgroundColor: "white",
        padding: 10,
        borderRadius: 10,
        alignItems: "center",
        elevation: 2,
    },
    thumb: {
        width: 64,
        height: 64,
        borderRadius: 6,
        backgroundColor: "#ddd",
        marginRight: 12,
    },
    itemTextBlock: { flex: 1 },
    itemTitle: { fontWeight: "600", marginBottom: 3 },
    itemCoords: { fontSize: 12, color: "#333" },
});
