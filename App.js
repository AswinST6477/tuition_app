import "react-native-gesture-handler";
import React from "react";
import {
  Platform,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NavigationContainer } from "@react-navigation/native";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Provider as PaperProvider } from "react-native-paper";
import { createStackNavigator } from "@react-navigation/stack";

import { AuthProvider, useAuth } from "./src/context/AuthContext";
import SignInScreen from "./src/screens/SignInScreen";
import StudentProfileSetupScreen from "./src/screens/StudentProfileSetupScreen";
import TutorProfileSetupScreen from "./src/screens/TutorProfileSetupScreen";
import HomeScreen from "./src/screens/HomeScreen";
import TutorHomeScreen from "./src/screens/TutorHomeScreen";
import UserScreen from "./src/screens/UserScreen";
import SettingScreen from "./src/screens/SettingScreen";
import ScheduleScreen from "./src/screens/ScheduleScreen";
import StudentsScreen from "./src/screens/StudentsScreen";
import TutorDetailsScreen from "./src/screens/TutorDetailsScreen";
import MyClassesScreen from "./src/screens/MyClassesScreen";

const Tab = createMaterialBottomTabNavigator();
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

function MainTabs() {
  const insets = useSafeAreaInsets();
  const { role } = useAuth();
  const isTutor = role === "tutor";

  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      activeColor="#4F46E5"
      inactiveColor="#B4B8C5"
      shifting={false}
      barStyle={{
        backgroundColor: "#FFFFFF",
        height: Platform.OS === "ios" ? 80 : 70 + insets.bottom,
        paddingBottom: insets.bottom,
        borderTopWidth: 1,
        borderTopColor: "#F0F0F0",
        elevation: 8,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: -5 },
      }}
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          if (route.name === "Dashboard")
            iconName = focused ? "home" : "home-outline";
          else if (route.name === "Schedule")
            iconName = focused ? "calendar" : "calendar-outline";
          else if (route.name === "MyClassesScreen")
            iconName = focused ? "book" : "book-outline";
          else if (route.name === "Students")
            iconName = focused ? "people" : "people-outline";
          else if (route.name === "Profile")
            iconName = focused ? "person" : "person-outline";
          return <Ionicons name={iconName} size={24} color={color} />;
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "500" },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={isTutor ? TutorHomeScreen : HomeScreen}
        options={{ tabBarLabel: "Home" }}
      />
      <Tab.Screen
        name="Schedule"
        component={ScheduleScreen}
        options={{ tabBarLabel: "Schedule" }}
      />
      {isTutor ? (
        <Tab.Screen
          name="Students"
          component={StudentsScreen}
          options={{ tabBarLabel: "Students" }}
        />
      ) : (
        <Tab.Screen
          name="MyClassesScreen"
          component={MyClassesScreen}
          options={{ tabBarLabel: "My Classes" }}
        />
      )}
      <Tab.Screen
        name="Profile"
        component={UserScreen}
        options={{ tabBarLabel: "Profile" }}
      />
    </Tab.Navigator>
  );
}

function CustomDrawerContent(props) {
  const { navigation } = props;
  const { role } = useAuth();
  const isTutor = role === "tutor";

  const menuItems = isTutor
    ? [
        { icon: "home-outline", label: "Dashboard", route: "Dashboard" },
        { icon: "calendar-outline", label: "Schedule", route: "Schedule" },
        { icon: "people-outline", label: "Students", route: "Students" },
        { icon: "person-outline", label: "Profile", route: "Profile" },
      ]
    : [
        { icon: "home-outline", label: "Home", route: "Dashboard" },
        { icon: "calendar-outline", label: "Schedule", route: "Schedule" },
        { icon: "book-outline", label: "My Classes", route: "MyClassesScreen" },
        { icon: "person-outline", label: "Profile", route: "Profile" },
      ];

  const secondaryItems = [
    { icon: "settings-outline", label: "Settings" },
    { icon: "help-circle-outline", label: "Help & Support" },
    { icon: "information-circle-outline", label: "About" },
  ];

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={drawerStyles.container}
    >
      <View style={drawerStyles.header}>
        <View style={drawerStyles.avatar}>
          <Text style={drawerStyles.avatarEmoji}>{isTutor ? "🧑‍🏫" : "🧑‍🎓"}</Text>
        </View>
        <Text style={drawerStyles.name}>
          {isTutor ? "David Kim" : "Jerel Smith"}
        </Text>
        <Text style={drawerStyles.email}>
          {isTutor ? "Tutor" : "Student"} account
        </Text>
      </View>

      <View style={drawerStyles.divider} />

      <View style={drawerStyles.section}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={drawerStyles.item}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate("MainTabs", { screen: item.route })
            }
          >
            <Ionicons name={item.icon} size={20} color="#4F46E5" />
            <Text style={drawerStyles.itemLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={drawerStyles.divider} />

      <View style={drawerStyles.section}>
        {secondaryItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={drawerStyles.item}
            activeOpacity={0.7}
          >
            <Ionicons name={item.icon} size={20} color="#64748B" />
            <Text style={[drawerStyles.itemLabel, { color: "#334155" }]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={drawerStyles.divider} />

      <TouchableOpacity style={drawerStyles.logoutItem} activeOpacity={0.7}>
        <Ionicons name="log-out-outline" size={20} color="#EF4444" />
        <Text style={drawerStyles.logoutLabel}>Log Out</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

function DrawerNavigatorWrapper() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: "#FFFFFF",
          elevation: 1,
          shadowOpacity: 0.05,
        },
        headerTitleStyle: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
        headerTintColor: "#0F172A",
        drawerStyle: { width: 280 },
        drawerType: "front",
        swipeEdgeWidth: 60,
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ title: "Tuition App" }}
      />
    </Drawer.Navigator>
  );
}

function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="SignIn"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: "#F8FAFC" },
      }}
    >
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen
        name="StudentProfileSetup"
        component={StudentProfileSetupScreen}
      />
      <Stack.Screen
        name="TutorProfileSetup"
        component={TutorProfileSetupScreen}
      />
      <Stack.Screen name="Drawer" component={DrawerNavigatorWrapper} />
      <Stack.Screen name="TutorDetails" component={TutorDetailsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <AuthProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </AuthProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

const drawerStyles = StyleSheet.create({
  container: { flex: 1, paddingTop: 0 },
  header: {
    backgroundColor: "#4F46E5",
    paddingTop: 50,
    paddingBottom: 24,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarEmoji: { fontSize: 30 },
  name: { fontSize: 16, fontWeight: "700", color: "#FFFFFF", marginBottom: 2 },
  email: { fontSize: 12, color: "rgba(255,255,255,0.8)" },
  divider: { height: 1, backgroundColor: "#F1F5F9", marginVertical: 8 },
  section: { paddingHorizontal: 12, paddingVertical: 4 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 14,
  },
  itemLabel: { fontSize: 14, fontWeight: "600", color: "#0F172A" },
  logoutItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    gap: 14,
  },
  logoutLabel: { fontSize: 14, fontWeight: "700", color: "#EF4444" },
});
