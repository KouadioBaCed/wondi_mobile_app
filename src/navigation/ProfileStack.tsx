import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ClientProfile from '../screens/client/ClientProfile';
import About from '../screens/client/profile/About';
import AddressForm from '../screens/client/profile/AddressForm';
import Addresses from '../screens/client/profile/Addresses';
import { AddressesProvider } from '../screens/client/profile/addressesStore';
import Notifications from '../screens/client/profile/Notifications';
import Payment from '../screens/client/profile/Payment';
import PaymentForm from '../screens/client/profile/PaymentForm';
import { PaymentProvider } from '../screens/client/profile/paymentStore';
import PersonalInfo from '../screens/client/profile/PersonalInfo';
import Security from '../screens/client/profile/Security';
import Support from '../screens/client/profile/Support';

export type ProfileStackParamList = {
  ProfileHome: undefined;
  PersonalInfo: undefined;
  Addresses: undefined;
  AddressForm: { id?: string } | undefined;
  Payment: undefined;
  PaymentForm: { id?: string } | undefined;
  Notifications: undefined;
  Security: undefined;
  Support: undefined;
  About: undefined;
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileStack() {
  return (
    <AddressesProvider>
      <PaymentProvider>
        <Stack.Navigator
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
        >
          <Stack.Screen name="ProfileHome" component={ClientProfile} />
          <Stack.Screen name="PersonalInfo" component={PersonalInfo} />
          <Stack.Screen name="Addresses" component={Addresses} />
          <Stack.Screen name="AddressForm" component={AddressForm} />
          <Stack.Screen name="Payment" component={Payment} />
          <Stack.Screen name="PaymentForm" component={PaymentForm} />
          <Stack.Screen name="Notifications" component={Notifications} />
          <Stack.Screen name="Security" component={Security} />
          <Stack.Screen name="Support" component={Support} />
          <Stack.Screen name="About" component={About} />
        </Stack.Navigator>
      </PaymentProvider>
    </AddressesProvider>
  );
}
