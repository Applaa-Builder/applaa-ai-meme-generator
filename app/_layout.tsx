import React from 'react';
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="create" 
        options={{ 
          title: "Create Meme",
          headerTitleStyle: {
            fontWeight: '600',
          },
        }} 
      />
      <Stack.Screen 
        name="challenge/[id]" 
        options={{ 
          title: "Challenge",
          headerTitleStyle: {
            fontWeight: '600',
          },
        }} 
      />
      <Stack.Screen 
        name="meme/[id]" 
        options={{ 
          title: "Meme Details",
          headerTitleStyle: {
            fontWeight: '600',
          },
        }} 
      />
      <Stack.Screen 
        name="premium" 
        options={{ 
          title: "Premium Templates",
          headerTitleStyle: {
            fontWeight: '600',
          },
        }} 
      />
    </Stack>
  );
}