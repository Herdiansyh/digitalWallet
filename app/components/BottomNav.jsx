import { useRouter, usePathname } from "expo-router";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    {
      name: "Home",
      icon: "home",
      route: "/",
      active: pathname === "/",
    },
    {
      name: "Transactions",
      icon: "receipt-long",
      route: "/transactions",
      active: pathname === "/transactions",
    },
    {
      name: "Budget",
      icon: "pie-chart",
      route: "/budget",
      active: pathname === "/budget",
    },
    {
      name: "Profile",
      icon: "person",
      route: "/profile",
      active: pathname === "/profile",
    },
  ];

  return (
    <View style={styles.navContainer}>
      <View style={styles.navWrapper}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.navItem}
            onPress={() => router.push(item.route)}
          >
            <MaterialIcons
              name={item.icon}
              size={28}
              color={item.active ? "#2563EB" : "#94A3B8"}
            />
            {item.active && <View style={styles.dot} />}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingBottom: 8,
    paddingTop: 12,
  },
  navWrapper: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingVertical: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2563EB",
    marginTop: 4,
  },
});
