import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { useRouter } from 'expo-router';
import { Sparkles, TrendingUp } from 'lucide-react-native';
import { useMemeStore } from '@/store/memeStore';
import { theme } from '@/constants/theme';
import MemeCard from '@/components/MemeCard';
import ChallengeCard from '@/components/ChallengeCard';
import { generateMemeIdeas } from '@/services/aiService';

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('trending');
  const [memeIdeas, setMemeIdeas] = useState<string[]>([]);
  const [loadingIdeas, setLoadingIdeas] = useState(false);

  // Use individual selectors to prevent infinite loops
  const memes = useMemeStore(state => state.memes);
  const challenges = useMemeStore(state => state.challenges);
  const isLoadingMemes = useMemeStore(state => state.isLoading.memes);
  const isLoadingChallenges = useMemeStore(state => state.isLoading.challenges);
  const errorMemes = useMemeStore(state => state.error.memes);
  const errorChallenges = useMemeStore(state => state.error.challenges);
  
  // Get actions
  const fetchTrendingMemes = useMemeStore(state => state.fetchTrendingMemes);
  const fetchPersonalizedMemes = useMemeStore(state => state.fetchPersonalizedMemes);
  const fetchChallenges = useMemeStore(state => state.fetchChallenges);

  // Load data based on active tab
  const loadData = async () => {
    if (activeTab === 'trending') {
      await fetchTrendingMemes();
    } else {
      await fetchPersonalizedMemes();
    }
    await fetchChallenges();
  };

  // Load meme ideas
  const loadMemeIdeas = async () => {
    if (loadingIdeas) return;
    
    setLoadingIdeas(true);
    try {
      const ideas = await generateMemeIdeas();
      setMemeIdeas(ideas);
    } catch (error) {
      console.error('Failed to load meme ideas:', error);
    } finally {
      setLoadingIdeas(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadData();
    loadMemeIdeas();
  }, []);
  
  // Load data when tab changes
  useEffect(() => {
    loadData();
  }, [activeTab]);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([loadData(), loadMemeIdeas()]);
    setRefreshing(false);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'trending' && styles.activeTab]} 
          onPress={() => setActiveTab('trending')}
        >
          <TrendingUp 
            size={16} 
            color={activeTab === 'trending' ? theme.colors.primary : theme.colors.subtext} 
          />
          <Text 
            style={[
              styles.tabText, 
              activeTab === 'trending' && styles.activeTabText
            ]}
          >
            Trending
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'for-you' && styles.activeTab]} 
          onPress={() => setActiveTab('for-you')}
        >
          <Sparkles 
            size={16} 
            color={activeTab === 'for-you' ? theme.colors.primary : theme.colors.subtext} 
          />
          <Text 
            style={[
              styles.tabText, 
              activeTab === 'for-you' && styles.activeTabText
            ]}
          >
            For You
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.challengeSection}>
        <Text style={styles.sectionTitle}>Daily Challenges</Text>
        {isLoadingChallenges ? (
          <ActivityIndicator color={theme.colors.primary} style={styles.loader} />
        ) : errorChallenges ? (
          <Text style={styles.errorText}>Failed to load challenges</Text>
        ) : challenges.length > 0 ? (
          challenges.slice(0, 2).map(challenge => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))
        ) : (
          <Text style={styles.emptyText}>No active challenges</Text>
        )}
      </View>

      <View style={styles.ideasSection}>
        <Text style={styles.sectionTitle}>AI Meme Ideas</Text>
        {loadingIdeas ? (
          <ActivityIndicator color={theme.colors.primary} />
        ) : (
          <View style={styles.ideasContainer}>
            {memeIdeas.map((idea, index) => (
              <TouchableOpacity 
                key={index}
                style={styles.ideaChip}
                onPress={() => {
                  router.push({
                    pathname: '/create',
                    params: { idea }
                  });
                }}
              >
                <Text style={styles.ideaText}>{idea}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <Text style={styles.sectionTitle}>
        {activeTab === 'trending' ? 'Trending Memes' : 'Memes For You'}
      </Text>
    </View>
  );
  
  const renderEmptyComponent = () => {
    if (isLoadingMemes) {
      return <ActivityIndicator color={theme.colors.primary} style={styles.loader} />;
    }
    
    if (errorMemes) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMemes}</Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={loadData}
          >
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }
    
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No memes found</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={memes}
        renderItem={({ item }) => <MemeCard meme={item} />}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyComponent}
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
  listContent: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.full,
    padding: 4,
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
  challengeSection: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },
  ideasSection: {
    marginBottom: theme.spacing.lg,
  },
  ideasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  ideaChip: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.small,
  },
  ideaText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text,
  },
  loader: {
    marginVertical: theme.spacing.lg,
  },
  errorContainer: {
    padding: theme.spacing.lg,
    alignItems: 'center',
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
  },
  emptyText: {
    color: theme.colors.subtext,
  },
});