import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Lock } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { MemeTemplate } from '@/types/meme';
import { theme } from '@/constants/theme';
import { useMemeStore } from '@/store/memeStore';

interface TemplateCardProps {
  template: MemeTemplate;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - theme.spacing.md * 3) / 2;

export default function TemplateCard({ template }: TemplateCardProps) {
  const router = useRouter();
  const setCurrentTemplate = useMemeStore(state => state.setCurrentTemplate);
  
  const handlePress = () => {
    if (template.isPremium) {
      // Show premium unlock dialog
      router.push('/premium');
    } else {
      setCurrentTemplate(template);
      router.push('/create');
    }
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.8}
      onPress={handlePress}
    >
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: template.imageUrl }} 
          style={styles.image} 
          resizeMode="cover"
        />
        {template.isPremium && (
          <View style={styles.premiumOverlay}>
            <Lock size={20} color="white" />
            <Text style={styles.premiumText}>Premium</Text>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{template.name}</Text>
        <View style={styles.stats}>
          <Text style={styles.popularity}>🔥 {template.popularity}%</Text>
          <Text style={styles.fields}>{template.textFields} fields</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: CARD_WIDTH,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  premiumOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumText: {
    color: 'white',
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.bold as any,
    marginTop: theme.spacing.xs,
  },
  info: {
    padding: theme.spacing.sm,
  },
  name: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold as any,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  popularity: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
  fields: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
});