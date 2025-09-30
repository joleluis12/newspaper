import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { useTheme } from "../context/ThemeContext";
import HomeScreen from "../screens/HomeScreen";
import NewsDetail from "../screens/NewsDetail";
import LoginScreen from "../screens/LoginScreen";
import { Article } from "../api/newsApi";

export type RootStackParamList = {
  Login: undefined;
  Home: undefined; // contenedor del drawer
  HomeDrawer: { role?: string }; // pantalla real de noticias
  NewsDetail: { article: Article };
};

const Stack = createStackNavigator<RootStackParamList>();
const Drawer = createDrawerNavigator<RootStackParamList>();

function DrawerContent(props: any) {
  const { colors, toggleTheme, increaseFont, decreaseFont, theme, fontSize } = useTheme();
  const categories = ["general", "technology", "sports", "health", "business", "science", "entertainment"];

  return (
    <DrawerContentScrollView {...props} style={{ backgroundColor: colors.background }}>
      {categories.map((cat) => (
        <DrawerItem
          key={cat}
          label={cat}
          labelStyle={{ color: colors.text, fontSize }}
          onPress={() =>
            props.navigation.navigate("Home", { screen: "HomeDrawer", params: { role: cat } })
          }
        />
      ))}
      <DrawerItem
        label={theme === "light" ? "Modo Oscuro" : "Modo Claro"}
        labelStyle={{ color: colors.text, fontSize }}
        onPress={toggleTheme}
      />
      <DrawerItem label="Aumentar letra" labelStyle={{ color: colors.text, fontSize }} onPress={increaseFont} />
      <DrawerItem label="Disminuir letra" labelStyle={{ color: colors.text, fontSize }} onPress={decreaseFont} />
    </DrawerContentScrollView>
  );
}


function DrawerNavigator() {
  const { colors } = useTheme();
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.accent },
        headerTintColor: "#fff",
      }}
    >
      <Drawer.Screen
        name="HomeDrawer"        // ✅ nombre único
        component={HomeScreen}
        options={{ title: "Noticias" }}
      />
    </Drawer.Navigator>
  );
}

function Navigator() {
  const { colors } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.accent },
        headerTintColor: "#fff",
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: "Iniciar Sesión" }} />
      <Stack.Screen name="Home" component={DrawerNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="NewsDetail" component={NewsDetail} options={{ title: "Detalles" }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Navigator />
    </NavigationContainer>
  );
}
