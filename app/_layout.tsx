import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)', 
};

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#ffffff', 
          },
          headerTitleStyle: {
            color: '#000000', 
          },
          headerTintColor: '#000000', 
          contentStyle: {
            backgroundColor: '#ffffff', 
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        
        <Stack.Screen 
          name="add-report" 
          options={{ 
            title: 'Agregar Reporte',
            headerStyle: { backgroundColor: '#ffffff' },
            headerTitleStyle: { color: '#000000' },
            headerTintColor: '#000000',
          }} 
        />
      </Stack>
      <StatusBar style="dark" /> 
    </ThemeProvider>
  );
}