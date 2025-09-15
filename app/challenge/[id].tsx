import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity,
  Image,
  ActivityIndicator
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Trophy, Clock, Users, ArrowRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemeStore } from '@/store/memeStore';
import { theme } from '@/constants/theme';
import MemeCard from '@/components/MemeCard';
import Button from '@/components/Button';
import { fetchChallenge, fetchChallengeSubmissions } from '@/services/apiService';
import { MemeChallenge, Meme } from '@/types/meme';

export default function ChallengeDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const setCurrentTemplate = useMemeStore(state => state.setCurrentTemplate);
  const templates = useMemeStore(state => state.templates);
  
  const [challenge, setChallenge] = useState<MemeChallenge | null>(null);
  const [submissions, setSubmissions] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('newest');
  
  useEffect(() => {
    loadChallengeData();
  }, [id]);
  
  const loadChallengeData = async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const [challengeData, submissionsData] = await Promise.all([
        fetchChallenge(id as string),
        fetchChallengeSubmissions(id as string)
      ]);
      
      if (!challengeData) {
        setError('Challenge not found');
      } else {
        setChallenge(challengeData);
        setSubmissions(submissionsData);
      }
    } catch (err) {
      setError('Failed to load challenge data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
  const getTimeRemaining = () => {
    if (!challenge) return '';
    
    const remaining = challenge.endDate - Date.now();
    if (remaining <= 0) return 'Ended';
    
    const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    }
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };
  
  const handleParticipate = () => {
    if (!challenge) return;
    
    if (challenge.templateId) {
      // If challenge has a specific template
      const template = templates.find(t => t.id === challenge.templateId);
      if (template) {
        setCurrentTemplate(template);
      }
    }
    
    router.push({
      pathname: '/create',
      params: { challengeId: challenge.id }
    });
  };
  
  const sortSubmissions = (submissions: Meme[]) => {
    if (sortBy === 'newest') {
      return [...submissions].sort((a, b) => b.createdAt - a.createdAt);
    } else {
      return [...submissions].sort((a, b) => b.likes - a.likes);
    }
  };
  
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }
  
  if (error || !challenge) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error || 'Challenge not found'}</Text>
        <Button 
          title="Go Back" 
          onPress={() => router.back()}
          style={styles.errorButton}
        />
      </View>
    );
  }
  
  const renderHeader = () => (
    <View style={styles.header}>
      <LinearGradient
        colors={['#6C5CE7', '#00CECE']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.challengeHeader}
      >
        <View style={styles.challengeInfo}>
          <View style={styles.titleRow}>
            <Trophy size={24} color="white" />
            <Text style={styles.title}>{challenge.title}</Text>
          </View>
          
          <Text style={styles.description}>{challenge.description}</Text>
          
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Clock size={16} color="white" />
              <Text style={styles.statText}>Ends in: {getTimeRemaining()}</Text>
            </View>
            
            <View style={styles.stat}>
              <Users size={16} color="white" />
              <Text style={styles.statText}>{challenge.participants} participants</Text>
            </View>
          </View>
          
          {challenge.prize && (
            <View style={styles.prizeContainer}>
              <Text style={styles.prizeLabel}>Prize:</Text>
              <Text style={styles.prizeText}>{challenge.prize}</Text>
            </View>
          )}
          
          <Button
            title="Participate Now"
            icon={<ArrowRight size={18} color="white" />}
            onPress={handleParticipate}
            style={styles.participateButton}
          />
        </View>
      </LinearGradient>
      
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>Sort by:</Text>
        <View style={styles.sortOptions}>
          <TouchableOpacity 
            style={[styles.sortOption, sortBy === 'newest' && styles.activeSortOption]} 
            onPress={() => setSortBy('newest')}
          >
            <Text 
              style={[
                styles.sortOptionText, 
                sortBy === 'newest' && styles.activeSortOptionText
              ]}
            >
              Newest
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.sortOption, sortBy === 'popular' && styles.activeSortOption]} 
            onPress={() => setSortBy('popular')}
          >
            <Text 
              style={[
                styles.sortOptionText, 
                sortBy === 'popular' && styles.activeSortOptionText
              ]}
            >
              Most Popular
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <Text style={styles.submissionsTitle}>
        Challenge Submissions ({submissions.length})
      </Text>
    </View>
  );
  
  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=400' }} 
        style={styles.emptyImage}
      />
      <Text style={styles.emptyTitle}>No submissions yet</Text>
      <Text style={styles.emptyText}>
        Be the first to participate in this challenge!
      </Text>
      <Button 
        title="Create Meme" 
        onPress={handleParticipate}
        style={styles.emptyButton}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={sortSubmissions(submissions)}
        renderItem={({ item }) => <MemeCard meme={item} />}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmptyList}
        contentContainerStyle={styles.listContent}
        onRefresh={loadChallengeData}
        refreshing={loading}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  challengeHeader: {
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
    ...theme.shadows.medium,
  },
  challengeInfo: {
    padding: theme.spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold as any,
    color: 'white',
    marginLeft: theme.spacing.sm,
  },
  description: {
    fontSize: theme.typography.sizes.md,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: theme.spacing.md,
  },
  stats: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.lg,
  },
  statText: {
    fontSize: theme.typography.sizes.sm,
    color: 'white',
    marginLeft: theme.spacing.xs,
  },
  prizeContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  prizeLabel: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold as any,
    color: 'white',
    marginBottom: theme.spacing.xs,
  },
  prizeText: {
    fontSize: theme.typography.sizes.md,
    color: 'white',
    fontWeight: theme.typography.weights.bold as any,
  },
  participateButton: {
    backgroundColor: 'white',
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  sortLabel: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text,
    marginRight: theme.spacing.sm,
  },
  sortOptions: {
    flexDirection: 'row',
    flex: 1,
  },
  sortOption: {
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    marginRight: theme.spacing.sm,
  },
  activeSortOption: {
    backgroundColor: theme.colors.primary,
  },
  sortOptionText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text,
  },
  activeSortOptionText: {
    color: 'white',
    fontWeight: theme.typography.weights.semibold as any,
  },
  submissionsTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.text,
  },
  listContent: {
    padding: theme.spacing.md,
    paddingTop: 0,
    paddingBottom: theme.spacing.xl,
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.small,
  },
  emptyImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: theme.spacing.md,
  },
  emptyTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  emptyText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.subtext,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  emptyButton: {
    minWidth: 150,
  },
  errorText: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.error,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  },
  errorButton: {
    alignSelf: 'center',
    minWidth: 120,
  },
});