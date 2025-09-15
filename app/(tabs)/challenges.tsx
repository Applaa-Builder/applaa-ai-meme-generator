import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator
} from 'react-native';
import { Trophy, Clock, Calendar } from 'lucide-react-native';
import { theme } from '@/constants/theme';
import { useMemeStore } from '@/store/memeStore';
import ChallengeCard from '@/components/ChallengeCard';
import { MemeChallenge } from '@/types/meme';

export default function ChallengesScreen() {
  const [activeTab, setActiveTab] = useState('active');
  const [refreshing, setRefreshing] = useState(false);
  
  // Use individual selectors to prevent infinite loops
  const challenges = useMemeStore(state => state.challenges);
  const isLoading = useMemeStore(state => state.isLoading.challenges);
  const error = useMemeStore(state => state.error.challenges);
  const fetchChallenges = useMemeStore(state => state.fetchChallenges);
  
  useEffect(() => {
    fetchChallenges();
  }, []);
  
  const getFilteredChallenges = useCallback((): MemeChallenge[] => {
    const now = Date.now();
    
    switch (activeTab) {
      case 'active':
        return challenges.filter(c => c.startDate <= now && c.endDate >= now);
      case 'upcoming':
        return challenges.filter(c => c.startDate > now);
      case 'past':
        return challenges.filter(c => c.endDate < now);
      default:
        return challenges;
    }
  }, [challenges, activeTab]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchChallenges();
    setRefreshing(false);
  }, [fetchChallenges]);

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Meme Challenges</Text>
      <Text style={styles.subtitle}>
        Participate in challenges to earn points and unlock premium content!
      </Text>
      
      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'active' && styles.activeTab]} 
          onPress={() => setActiveTab('active')}
        >
          <Trophy 
            size={16} 
            color={activeTab === 'active' ? theme.colors.primary : theme.colors.subtext} 
          />
          <Text 
            style={[
              styles.tabText, 
              activeTab === 'active' && styles.activeTabText
            ]}
          >
            Active
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]} 
          onPress={() => setActiveTab('upcoming')}
        >
          <Calendar 
            size={16} 
            color={activeTab === 'upcoming' ? theme.colors.primary : theme.colors.subtext} 
          />
          <Text 
            style={[
              styles.tabText, 
              activeTab === 'upcoming' && styles.activeTabText
            ]}
          >
            Upcoming
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'past' && styles.activeTab]} 
          onPress={() => setActiveTab('past')}
        >
          <Clock 
            size={16} 
            color={activeTab === 'past' ? theme.colors.primary : theme.colors.subtext} 
          />
          <Text 
            style={[
              styles.tabText, 
              activeTab === 'past' && styles.activeTabText
            ]}
          >
            Past
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  
  const renderEmptyComponent = () => {
    if (isLoading) {
      return <ActivityIndicator color={theme.colors.primary} style={styles.loader} />;
    }
    
    if (error) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={fetchChallenges}
          >
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }
    
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          {activeTab === 'active' ? 'No active challenges' : 
           activeTab === 'upcoming' ? 'No upcoming challenges' : 
           'No past challenges'}
        </Text>
      </View>
    );
  };

  // Memoize filtered challenges to prevent unnecessary re-renders
  const filteredChallenges = getFilteredChallenges();

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredChallenges}
        renderItem={({ item }) => <ChallengeCard challenge={item} />}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyComponent}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold as any,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.subtext,
    marginBottom: theme.spacing.lg,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.full,
    padding: 4,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
  },
  activeTab: {
    backgroundColor: theme.colors.background,
    ...theme.shadows.small,
  },
  tabText: {
    marginLeft: theme.spacing.xs,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium as any,
    color: theme.colors.subtext,
  },
  activeTabText: {
    color: theme.colors.primary,
    fontWeight: theme.typography.weights.semibold as any,
  },
  listContent: {
    padding: theme.spacing.md,
    paddingTop: 0,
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
    margin: theme.spacing.md,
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
  emptyContainer: {
    padding: theme.spacing.lg,
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    margin: theme.spacing.md,
  },
  emptyText: {
    color: theme.colors.subtext,
  },
});