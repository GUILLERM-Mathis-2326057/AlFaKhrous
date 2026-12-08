import { Tabs } from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { FavorisProvider } from "../context/FavorisContext";

export default function TabsLayout() {
  return (
    <FavorisProvider>
      <Tabs screenOptions={{ tabBarActiveTintColor: "#E03131" }}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Carte",
            tabBarIcon: ({ color }) => <FontAwesome name="map" size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="recherche"
          options={{
            title: "Recherche",
            tabBarIcon: ({ color }) => <FontAwesome name="search" size={24} color={color} />,
          }}
        />
        <Tabs.Screen
          name="favoris"
          options={{
            title: "Favoris",
            tabBarIcon: ({ color }) => <FontAwesome name="heart" size={24} color={color} />,
          }}
        />
      </Tabs>
    </FavorisProvider>
  );
}