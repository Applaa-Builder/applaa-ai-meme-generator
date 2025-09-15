import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Heart, MessageCircle, Share, Award } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Meme } from '@/types/meme';
import { theme } from '@/constants/theme';
import { useMemeStore } from '@/store/memeStore';

interface MemeCardProps {
  meme: Meme;
  showActions?: boolean;
}

const { width } = Dimensions.get('window');

export default function MemeCard({ meme, showActions = true }: MemeCardProps) {
  const router = useRouter();
  const likeMeme = useMemeStore(state => state.likeMeme);
  
  const handleLike = () => {
    likeMeme(meme.id);
  };
  
  const handleComment = () => {
    router.push(`/meme/${meme.id}`);
  };
  
  const handleShare = () => {
    // Share functionality would be implemented here
    console.log('Share meme:', meme.id);
  };
  
  const handlePress = () => {
    router.push(`/meme/${meme.id}`);
  };
  
  const timeAgo = () => {
    const seconds = Math.floor((Date.now() - meme.createdAt) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + 'y';
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + 'mo';
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + 'd';
    
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + 'h';
    
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + 'm';
    
    return Math.floor(seconds) + 's';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.username}>@{meme.username}</Text>
        <Text style={styles.time}>{timeAgo()}</Text>
        {meme.isChallenge && (
          <View style={styles.challengeBadge}>
            <Award size={14} color={theme.colors.background} />
            <Text style={styles.challengeText}>Challenge</Text>
          </View>
        )}
      </View>
      
      <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
        <View style={styles.memeContainer}>
          <Image 
            source={{ uri: meme.imageUrl }} 
            style={styles.memeImage} 
            resizeMode="cover"
          />
          {meme.texts.map((text, index) => (
            <View 
              key={index} 
              style={[
                styles.textOverlay, 
                index === 0 ? styles.topText : 
                index === meme.texts.length - 1 ? styles.bottomText : 
                styles.middleText
              ]}
            >
              <Text style={styles.memeText}>{text}</Text>
            </View>
          ))}
        </View>
      </TouchableOpacity>
      
      {showActions && (
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
            <Heart 
              size={20} 
              color={theme.colors.text} 
              fill={meme.likes > 0 ? theme.colors.primary : 'transparent'}
            />
            <Text style={styles.actionText}>{meme.likes}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
            <MessageCircle size={20} color={theme.colors.text} />
            <Text style={styles.actionText}>{meme.comments}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <Share size={20} color={theme.colors.text} />
            <Text style={styles.actionText}>{meme.shares}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
    ...theme.shadows.small,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  username: {
    fontWeight: theme.typography.weights.semibold as any,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text,
  },
  time: {
    marginLeft: theme.spacing.sm,
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
  challengeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    marginLeft: 'auto',
  },
  challengeText: {
    color: theme.colors.background,
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium as any,
    marginLeft: 2,
  },
  memeContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
  },
  memeImage: {
    width: '100%',
    height: '100%',
  },
  textOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topText: {
    top: '5%',
  },
  middleText: {
    top: '50%',
    transform: [{ translateY: -15 }],
  },
  bottomText: {
    bottom: '5%',
  },
  memeText: {
    color: 'white',
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  actions: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.xl,
  },
  actionText: {
    marginLeft: theme.spacing.xs,
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
});