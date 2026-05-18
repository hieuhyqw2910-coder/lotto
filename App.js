import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import AnalysisScreen from './src/screens/AnalysisScreen';
import GeneratorScreen from './src/screens/GeneratorScreen';
import TicketCheckerScreen from './src/screens/TicketCheckerScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#0D47A1' },
            headerTintColor: '#fff',
            tabBarActiveTintColor: '#0D47A1',
            tabBarLabelStyle: { fontSize: 11 },
          }}
        >
          <Tab.Screen name="Trang chủ" component={HomeScreen} />
          <Tab.Screen name="Lịch sử" component={HistoryScreen} />
          <Tab.Screen name="Phân tích" component={AnalysisScreen} />
          <Tab.Screen name="Tạo số" component={GeneratorScreen} />
          <Tab.Screen name="Kiểm tra vé" component={TicketCheckerScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
