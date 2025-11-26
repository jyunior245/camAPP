import * as Location from "expo-location";
import { Photo } from "../entities/Photo";

export default class PhotoService {
    async getLocation(): Promise<{ latitude: number | null; longitude: number | null }> {
        try {
            const loc = await Location.getCurrentPositionAsync({});
            return {
                latitude: loc.coords.latitude,
                longitude: loc.coords.longitude,
            };
        } catch {
            return { latitude: null, longitude: null };
        }
    }

    createPhoto(uri: string, latitude: number | null, longitude: number | null): Photo {
        return {
            uri,
            latitude,
            longitude,
            timestamp: Date.now(),
        };
    }
}
