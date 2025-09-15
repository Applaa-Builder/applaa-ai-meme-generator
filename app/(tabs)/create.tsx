import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/constants/theme';
import Button from '@/components/Button';
import { Image, Sparkles } from 'lucide-react-native';

export default function CreateTabScreen() {
  const router = useRouter();
  
  useEffect(() => {
    // This is just a redirect screen, so we immediately push to the create modal
    // Use setTimeout to avoid immediate navigation which can cause issues
    const timer = setTimeout(() => {
      router.replace('/create');
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create a Meme</Text>
      
      <View style={styles.options}>
        <Button 
          title="Choose Template" 
          icon={<Image size={20} color="white" />}
          onPress={() => router.push('/templates')}
          style={styles.button}
        />
        
        <Button 
          title="AI Generator" 
          icon={<Sparkles size={20} color="white" />}
          variant="secondary"
          onPress={() => router.push('/create')}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold as any,
    marginBottom: theme.spacing.xl,
    color: theme.colors.text,
  },
  options: {
    width: '100%',
  },
  button: {
    marginBottom: theme.spacing.md,
  },
});