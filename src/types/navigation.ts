import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Register: undefined;
  Login: undefined;
  Verification: { email: string };
  ForgotPassword: undefined;
  MainTabs: undefined;
};

export type RegisterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList,'Register'>;
