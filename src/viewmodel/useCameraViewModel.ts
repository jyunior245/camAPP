import { useState, useRef, useEffect } from "react";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import { Photo } from "../model/entities/Photo";
import PhotoService from "../model/services/PhotoService";

export function useCameraViewModel(onPhotoCaptured: (p: Photo) => void) {
    const [facing, setFacing] = useState<CameraType>("back");
    const [permission, requestPermission] = useCameraPermissions();
    const [locationGranted, setLocationGranted] = useState(false);
    const cameraRef = useRef<CameraView>(null);

    const service = new PhotoService();

    async function requestLocationPermission() {
        const { status } = await Location.requestForegroundPermissionsAsync();
        setLocationGranted(status === "granted");
    }

    useEffect(() => {
        requestLocationPermission();
    }, []);

    function toggleCameraFacing() {
        setFacing((current) => (current === "back" ? "front" : "back"));
    }

    async function capturePhoto() {
        const result = await cameraRef.current?.takePictureAsync({ quality: 1 });
        if (!result?.uri) return;
        const { latitude, longitude } = await service.getLocation();
        const photo = service.createPhoto(result.uri, latitude, longitude);

        onPhotoCaptured(photo);
    }

    return {
        cameraRef,
        facing,
        permission,
        locationGranted,
        toggleCameraFacing,
        requestPermission,
        capturePhoto,
    };
}
