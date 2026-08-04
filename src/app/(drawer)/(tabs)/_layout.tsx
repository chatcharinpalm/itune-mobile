import FontAwesome from '@expo/vector-icons/FontAwesome';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Tabs } from 'expo-router';
import { DrawerToggleButton } from 'expo-router/drawer';
import { colors, fonts, gradients } from '@/theme';

export default function TabsLayout() {
  return (
    <Tabs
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
        headerLeft: () => <DrawerToggleButton tintColor="white" />,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.label, fontSize: 11 },
        tabBarStyle: {
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
        },
        tabBarBackground: () => (
          <BlurView intensity={80} tint="light" style={{ flex: 1, overflow: 'hidden' }} />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Songs',
          tabBarLabel: 'Songs',
          tabBarIcon: ({ color, size }) => <FontAwesome name="music" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="videos"
        options={{
          title: 'Music Videos',
          tabBarLabel: 'Videos',
          tabBarIcon: ({ color, size }) => <FontAwesome name="video-camera" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
