import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ClientOffers from '../screens/client/ClientOffers';
import ChooseOffer from '../screens/client/offers/ChooseOffer';
import MySubscription from '../screens/client/offers/MySubscription';

export type OffersStackParamList = {
  OffersHome: undefined;
  ChooseOffer: undefined;
  MySubscription: undefined;
};

const Stack = createNativeStackNavigator<OffersStackParamList>();

export default function OffersStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
    >
      <Stack.Screen name="OffersHome" component={ClientOffers} />
      <Stack.Screen name="ChooseOffer" component={ChooseOffer} />
      <Stack.Screen name="MySubscription" component={MySubscription} />
    </Stack.Navigator>
  );
}
