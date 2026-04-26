import { Feather, FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleProp, TextStyle } from 'react-native';

export interface IconProps {
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
}

export type LucideIcon = React.ComponentType<IconProps>;

const make =
  (Pack: any, name: string): LucideIcon =>
  ({ size = 18, color = '#000', style }: IconProps) =>
    <Pack name={name} size={size} color={color} style={style} />;

export const ArrowLeft = make(Feather, 'arrow-left');
export const ArrowRight = make(Feather, 'arrow-right');
export const Bell = make(Feather, 'bell');
export const Bike = make(FontAwesome5, 'bicycle');
export const Camera = make(Feather, 'camera');
export const Car = make(FontAwesome5, 'car');
export const Check = make(Feather, 'check');
export const CheckCircle2 = make(Feather, 'check-circle');
export const ChevronRight = make(Feather, 'chevron-right');
export const Clock = make(Feather, 'clock');
export const CreditCard = make(Feather, 'credit-card');
export const Eye = make(Feather, 'eye');
export const EyeOff = make(Feather, 'eye-off');
export const Lock = make(Ionicons, 'lock-closed');
export const LogIn = make(Feather, 'log-in');
export const LogOut = make(Feather, 'log-out');
export const MapPin = make(Feather, 'map-pin');
export const Navigation = make(Feather, 'navigation');
export const Package = make(Feather, 'package');
export const Phone = make(Ionicons, 'call');
export const PhoneCall = make(Feather, 'phone-call');
export const Plus = make(Feather, 'plus');
export const Power = make(Feather, 'power');
export const Sparkles = make(Ionicons, 'sparkles');
export const Star = make(Feather, 'star');
export const TrendingUp = make(Feather, 'trending-up');
export const Truck = make(Feather, 'truck');
export const User = make(Ionicons, 'person');
export const UserPlus = make(Feather, 'user-plus');
export const X = make(Feather, 'x');
export const Zap = make(Feather, 'zap');
export const Menu = make(Feather, 'menu');
export const Home = make(Feather, 'home');
export const Settings = make(Feather, 'settings');
export const Search = make(Feather, 'search');
export const Info = make(Feather, 'info');
export const AlertCircle = make(Feather, 'alert-circle');
export const Mail = make(Feather, 'mail');
export const Heart = make(Feather, 'heart');
export const Share = make(Feather, 'share-2');
export const Trash = make(Feather, 'trash-2');
export const Edit = make(Feather, 'edit-2');
export const Calendar = make(Feather, 'calendar');
export const Filter = make(Feather, 'filter');
export const MessageCircle = make(Feather, 'message-circle');
export const Shield = make(MaterialIcons, 'shield');
export const Wallet = make(Ionicons, 'wallet');
export const HeartFill = make(Ionicons, 'heart');
export const HomeFill = make(Ionicons, 'home');
export const PersonFill = make(Ionicons, 'person');
export const DollarSign = make(Feather, 'dollar-sign');
export const Activity = make(Feather, 'activity');
export const PieChart = make(Feather, 'pie-chart');
export const ChevronUp = make(Feather, 'chevron-up');
export const ChevronDown = make(Feather, 'chevron-down');
export const BarChart = make(Feather, 'bar-chart-2');
export const Briefcase = make(Feather, 'briefcase');
export const Tag = make(Feather, 'tag');
