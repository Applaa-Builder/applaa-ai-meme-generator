import React, { useEffect, useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { 
  Award, 
  Flame, 
  Settings, 
  Share2, 
  Heart, 
  Image as ImageIcon,
  TrendingUp
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useMemeStore } from '@/store/memeStore';
import { theme } from '@/constants/theme';
import MemeCard from '@/components/MemeCard';
import Button from '@/components/Button';

export default function ProfileScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  
  // Use individual selectors to prevent infinite loops
  const userStats = useMemeStore(state => state.userStats);
  const userMemes = useMemeStore(state => state.userMemes);
  const isLoading = useMemeStore(state => state.isLoading.userMemes);
  const error = useMemeStore(state => state.error.userMemes);
  const fetchUserMemes = useMemeStore(state => state.fetchUserMemes);
  
  useEffect(() => {
    fetchUserMemes('user1'); // Replace with actual user ID
  }, []);
  
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchUserMemes('user1'); // Replace with actual user ID
    setRefreshing(false);
  }, [fetchUserMemes]);
  
  const getLevel = useCallback(() => {
    return userStats.level;
  }, [userStats.level]);
  
  const getNextLevelProgress = useCallback(() => {
    const pointsPerLevel = 100;
    const currentLevelPoints = userStats.points % pointsPerLevel;
    return (currentLevelPoints / pointsPerLevel) * 100;
  }, [userStats.points]);

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[theme.colors.primary]}
          tintColor={theme.colors.primary}
        />
      }
    >
      <View style={styles.header}>
        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200' }} 
              style={styles.avatar} 
            />
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{getLevel()}</Text>
            </View>
          </View>
          
          <View style={styles.userInfo}>
            <Text style={styles.username}>MemeCreator</Text>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{userStats.totalMemes}</Text>
                <Text style={styles.statLabel}>Memes</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{userStats.totalLikes}</Text>
                <Text style={styles.statLabel}>Likes</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <View style={styles.streakContainer}>
                  <Flame size={16} color={theme.colors.warning} />
                  <Text style={styles.statValue}>{userStats.streak}</Text>
                </View>
                <Text style={styles.statLabel}>Streak</Text>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.levelProgress}>
          <View style={styles.levelProgressHeader}>
            <Text style={styles.levelProgressText}>
              Level {getLevel()} • {userStats.points} points
            </Text>
            <Text style={styles.levelProgressNext}>
              {100 - (userStats.points % 100)} to next level
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${getNextLevelProgress()}%` }
              ]} 
            />
          </View>
        </View>
        
        <View style={styles.actions}>
          <Button 
            title="Create Meme" 
            icon={<ImageIcon size={18} color="white" />}
            onPress={() => router.push('/create')}
            style={styles.createButton}
          />
          
          <View style={styles.secondaryActions}>
            <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/settings')}>
              <Settings size={22} color={theme.colors.text} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Share2 size={22} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      <View style={styles.badgesSection}>
        <Text style={styles.sectionTitle}>Badges</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.badge}>
            <Award size={32} color={theme.colors.primary} />
            <Text style={styles.badgeText}>Meme Creator</Text>
          </View>
          <View style={[styles.badge, styles.lockedBadge]}>
            <TrendingUp size={32} color={theme.colors.subtext} />
            <Text style={styles.lockedBadgeText}>Trending</Text>
          </View>
          <View style={[styles.badge, styles.lockedBadge]}>
            <Heart size={32} color={theme.colors.subtext} />
            <Text style={styles.lockedBadgeText}>100 Likes</Text>
          </View>
          <View style={[styles.badge, styles.lockedBadge]}>
            <Flame size={32} color={theme.colors.subtext} />
            <Text style={styles.lockedBadgeText}>7 Day Streak</Text>
          </View>
        </ScrollView>
      </View>
      
      <View style={styles.memesSection}>
        <Text style={styles.sectionTitle}>Your Memes</Text>
        
        {isLoading ? (
          <ActivityIndicator color={theme.colors.primary} style={styles.loader} />
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={() => fetchUserMemes('user1')}
            >
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : userMemes.length > 0 ? (
          userMemes.map(meme => (
            <MemeCard key={meme.id} meme={meme} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <ImageIcon size={48} color={theme.colors.subtext} />
            <Text style={styles.emptyStateTitle}>No memes yet</Text>
            <Text style={styles.emptyStateText}>
              Create your first meme to see it here!
            </Text>
            <Button 
              title="Create Meme" 
              onPress={() => router.push('/create')}
              style={styles.emptyStateButton}
            />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: theme.spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: theme.colors.primary,
  },
  levelBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.primary,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.colors.background,
  },
  levelText: {
    color: 'white',
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.bold as any,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold as any,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.bold as any,
    color: theme.colors.text,
  },
  statLabel: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.subtext,
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: theme.colors.border,
    marginHorizontal: theme.spacing.md,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelProgress: {
    marginBottom: theme.spacing.md,
  },
  levelProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  levelProgressText: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium as any,
    color: theme.colors.text,
  },
  levelProgressNext: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
  progressBar: {
    height: 6,
    backgroundColor: theme.colors.border,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  createButton: {
    flex: 1,
  },
  secondaryActions: {
    flexDirection: 'row',
    marginLeft: theme.spacing.md,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: theme.spacing.sm,
    ...theme.shadows.small,
  },
  badgesSection: {
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },
  badge: {
    width: 90,
    height: 90,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
    padding: theme.spacing.sm,
    ...theme.shadows.small,
  },
  badgeText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium as any,
    color: theme.colors.text,
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },
  lockedBadge: {
    opacity: 0.5,
  },
  lockedBadgeText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.subtext,
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },
  memesSection: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  loader: {
    marginVertical: theme.spacing.lg,
  },
  errorContainer: {
    padding: theme.spacing.lg,
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
  },
  errorText: {
    color: theme.colors.error,
    marginBottom: theme.spacing.md,
  },
  retryButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
  },
  retryText: {
    color: 'white',
    fontWeight: theme.typography.weights.medium as any,
  },
  emptyState: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.small,
  },
  emptyStateTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.xs,
  },
  emptyStateText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.subtext,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  emptyStateButton: {
    minWidth: 150,
  },
});