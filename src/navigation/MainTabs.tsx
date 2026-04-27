import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

//SCREENS
import AddSpotScreen from "../screens/AddSpotScreen";
import DiscoverScreen from "../screens/DiscoverScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        //İKON MANTIK FONKSİYONU : Hangi sayfaya hangi ikon gelecek?
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === "Discover") {
            iconName = focused ? "compass" : "compass-outline";
          } else if (route.name === "AddSpot") {
            iconName = focused ? "add-circle" : "add-circle-outline";
          } else if (route.name == "Profile") {
            iconName = focused ? "person" : "person-outline";
          }

          //Seçilen ikonu ekrana basma
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        //Alt menü renk ayarları
        tabBarActiveTintColor: "#6366f1", //Seçili olan mor
        tabBarInactiveColor: "gray", //Seçili olmayan gri
        headerShown: true, //üstte sayfa isimleri yazsın
      })}
    >
      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{ title: "Keşfet" }}
      />
      <Tab.Screen
        name="AddSpot"
        component={AddSpotScreen}
        options={{ title: "Yeni Mekan" }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Profil" }}
      />
    </Tab.Navigator>
  );
}
