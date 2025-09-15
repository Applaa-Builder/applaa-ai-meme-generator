import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Heart, MessageCircle, Share2 } from 'lucide-react-native';
import { useMemeStore } from '@/store/memeStore';
import { theme } from '@/constants/theme';
import Button from '@/components/Button';

export default function MemeDetailScreen() {
  const { id } = useLocalSearchParams();
  const memes = useMemeStore(state => state.memes);
  const likeMeme = useMemeStore(state => state.likeMeme);
  
  const meme = memes.find(m => m.id === id);
  const [comment, setComment] = useState('');
  
  if (!meme) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Meme not found</Text>
      </View>
    );
  }
  
  const handleLike = () => {
    likeMeme(meme.id);
  };
  
  const handleShare = () => {
    // In a real app, we would implement sharing functionality
    console.log('Share meme:', meme.id);
  };
  
  const handleComment = () => {
    if (!comment.trim()) return;
    
    // In a real app, we would add the comment to the database
    console.log('New comment:', comment);
    setComment('');
  };
  
  const timeAgo = () => {
    const seconds = Math.floor((Date.now() - meme.createdAt) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + ' years ago';
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + ' months ago';
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + ' days ago';
    
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + ' hours ago';
    
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + ' minutes ago';
    
    return Math.floor(seconds) + ' seconds ago';
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.username}>@{meme.username}</Text>
          <Text style={styles.time}>{timeAgo()}</Text>
        </View>
        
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
        
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
            <Heart 
              size={24} 
              color={theme.colors.text} 
              fill={meme.likes > 0 ? theme.colors.primary : 'transparent'}
            />
            <Text style={styles.actionText}>{meme.likes} likes</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={24} color={theme.colors.text} />
            <Text style={styles.actionText}>{meme.comments} comments</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <Share2 size={24} color={theme.colors.text} />
            <Text style={styles.actionText}>{meme.shares} shares</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.commentsSection}>
          <Text style={styles.sectionTitle}>Comments</Text>
          
          <View style={styles.commentInputContainer}>
            <TextInput
              style={styles.commentInput}
              placeholder="Add a comment..."
              value={comment}
              onChangeText={setComment}
              placeholderTextColor={theme.colors.subtext}
            />
            <Button
              title="Post"
              onPress={handleComment}
              size="small"
              disabled={!comment.trim()}
            />
          </View>
          
          {meme.comments > 0 ? (
            <View style={styles.commentsList}>
              {/* In a real app, we would fetch and display comments */}
              <View style={styles.commentItem}>
                <View style={styles.commentHeader}>
                  <Text style={styles.commentUsername}>@user123</Text>
                  <Text style={styles.commentTime}>2h ago</Text>
                </View>
                <Text style={styles.commentText}>This is hilarious! 😂</Text>
              </View>
              
              <View style={styles.commentItem}>
                <View style={styles.commentHeader}>
                  <Text style={styles.commentUsername}>@meme_lover</Text>
                  <Text style={styles.commentTime}>1h ago</Text>
                </View>
                <Text style={styles.commentText}>So relatable!</Text>
              </View>
            </View>
          ) : (
            <View style={styles.noComments}>
              <Text style={styles.noCommentsText}>No comments yet. Be the first to comment!</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  username: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold as any,
    color: theme.colors.text,
  },
  time: {
    marginLeft: theme.spacing.sm,
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
  memeContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
    ...theme.shadows.medium,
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
    justifyContent: 'space-around',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    marginBottom: theme.spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    marginLeft: theme.spacing.xs,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text,
  },
  commentsSection: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },
  commentInputContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  commentInput: {
    flex: 1,
    height: 44,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.text,
    marginRight: theme.spacing.sm,
    ...theme.shadows.small,
  },
  commentsList: {
    marginTop: theme.spacing.md,
  },
  commentItem: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  commentUsername: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold as any,
    color: theme.colors.text,
  },
  commentTime: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.subtext,
  },
  commentText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text,
  },
  noComments: {
    padding: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.small,
  },
  noCommentsText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.subtext,
    textAlign: 'center',
  },
  errorText: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.error,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});