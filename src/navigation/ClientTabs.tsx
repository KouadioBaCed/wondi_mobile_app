import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ClientHome from '../screens/client/ClientHome';
import ClientCourses from '../screens/client/ClientCourses';
import ClientFavorites from '../screens/client/ClientFavorites';
import OffersStack from './OffersStack';
import ProfileStack from './ProfileStack';
import { colors, gradients } from '../theme/colors';
import { Heart, Home, LucideIcon, Package, Tag, User } from '../theme/icons';

const Tab = createBottomTabNavigator();

function TabIcon({ Icon, focused }: { Icon: LucideIcon; focused: boolean }) {
  if (focused) {
    return (
      <View style={styles.activeOuter}>
        <LinearGradient
          colors={gradients.button}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.activeInner}
        >
          <Icon size={28} color={colors.white} />
        </LinearGradient>
      </View>
    );
  }
  return (
    <View style={styles.iconWrap}>
      <Icon size={22} color={colors.gray500} />
    </View>
  );
}

export default function ClientTabs() {
  const insets = useSafeAreaInsets();
  const bottomExtra = Math.max(insets.bottom, 14);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryDeep,
        tabBarInactiveTintColor: colors.gray500,
        tabBarShowLabel: false,
        tabBarStyle: [
          styles.tabBar,
          {
            height: 64 + bottomExtra,
            paddingBottom: bottomExtra,
          },
        ],
        tabBarItemStyle: styles.tabItem,
      }}
    >
      <Tab.Screen
        name="Accueil"
        component={ClientHome}
        options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={Home} focused={focused} /> }}
      />
      <Tab.Screen
        name="Offres"
        component={OffersStack}
        options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={Tag} focused={focused} /> }}
      />
      <Tab.Screen
        name="Courses"
        component={ClientCourses}
        options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={Package} focused={focused} /> }}
      />
      <Tab.Screen
        name="Favoris"
        component={ClientFavorites}
        options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={Heart} focused={focused} /> }}
      />
      <Tab.Screen
        name="Profil"
        component={ProfileStack}
        options={{ tabBarIcon: ({ focused }) => <TabIcon Icon={User} focused={focused} /> }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopWidth: 0,
    paddingTop: 10,
    elevation: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: -4 },
    overflow: 'visible',
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -28,
    shadowColor: colors.primaryDeep,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
  },
  activeInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
