import FontAwesome from '@expo/vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import { Drawer } from 'expo-router/drawer';
import { ColorValue, StyleSheet, View } from 'react-native';
import { colors, fonts, gradients, radius } from '@/theme';

const styles = StyleSheet.create({
  iconChip: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const iconChip = (background: string, icon: string, color: ColorValue, size: number) => (
  <View style={[styles.iconChip, { backgroundColor: background }]}>
    <FontAwesome name={icon as any} size={size - 4} color={color} />
  </View>
);

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerBackground: () => (
          <LinearGradient
            colors={gradients.header}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ flex: 1 }}
          />
        ),
        headerTintColor: 'white',
        headerTitleStyle: { fontFamily: fonts.headline, fontSize: 18 },
        drawerStyle: {
          backgroundColor: colors.drawerBg,
          width: 240,
        },
        drawerActiveBackgroundColor: 'rgba(255,255,255,0.12)',
        drawerActiveTintColor: '#FFF',
        drawerInactiveTintColor: colors.drawerInactive,
        drawerLabelStyle: { fontFamily: fonts.labelBold },
        drawerItemStyle: { borderRadius: radius.md },
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          title: 'Search',
          drawerLabel: 'Search',
          drawerIcon: ({ color, size }: { color: ColorValue; size: number }) =>
            iconChip(colors.secondarySoft, 'search', colors.secondary, size),
        }}
      />
      <Drawer.Screen
        name="about"
        options={{
          title: 'About',
          drawerLabel: 'About',
          drawerIcon: ({ color, size }: { color: ColorValue; size: number }) =>
            iconChip(colors.tealSoft, 'info-circle', colors.teal, size),
        }}
      />
    </Drawer>
  );
}
