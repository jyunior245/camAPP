import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { useState } from "react";
import CameraScreen from "./src/views/CameraScreen";
import GalleryScreen from "./src/views/GalleryScreen";
import { Photo } from "./src/model/entities/Photo";

const Stack = createStackNavigator();

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);

  return (<NavigationContainer>
    <Stack.Navigator initialRouteName="Camera">
      <Stack.Screen
        name="Camera"
        component={CameraScreen}
        initialParams={{ photos, setPhotos }}
      />
      <Stack.Screen
        name="Gallery"
        component={GalleryScreen}
        initialParams={{ photos }}
      />
    </Stack.Navigator> </NavigationContainer>
  );
}
