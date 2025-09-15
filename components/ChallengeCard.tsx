import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Trophy, Clock, Users } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { MemeChallenge } from '@/types/meme';
import { theme } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

interface ChallengeCardProps {
  challenge: MemeChallenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const router = useRouter();
  
  const handlePress = () => {
    router.push(`/challenge/${challenge.id}`);
  };
  
  const getTimeRemaining = () => {
    const remaining = challenge.endDate - Date.now();
    const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
      return `${days}d ${hours}h`;
    }
    return `${hours}h`;
  };

  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={handlePress}
    >
      <LinearGradient
        colors={['#6C5CE7', '#00CECE']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.container}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Trophy size={20} color="white" />
            <Text style={styles.title}>{challenge.title}</Text>
          </View>
          
          <Text style={styles.description}>{challenge.description}</Text>
          
          <View style={styles.footer}>
            <View style={styles.stat}>
              <Clock size={16} color="white" />
              <Text style={styles.statText}>{getTimeRemaining()}</Text>
            </View>
            
            <View style={styles.stat}>
              <Users size={16} color="white" />
              <Text style={styles.statText}>{challenge.participants}</Text>
            </View>
            
            {challenge.prize && (
              <View style={styles.prize}>
                <Text style={styles.prizeText}>{challenge.prize}</Text>
              </View>
            )}
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
    ...theme.shadows.medium,
  },
  content: {
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    color: 'white',
    marginLeft: theme.spacing.sm,
  },
  description: {
    fontSize: theme.typography.sizes.md,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: theme.spacing.md,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  statText: {
    fontSize: theme.typography.sizes.sm,
    color: 'white',
    marginLeft: theme.spacing.xs,
  },
  prize: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    marginLeft: 'auto',
  },
  prizeText: {
    fontSize: theme.typography.sizes.xs,
    color: 'white',
    fontWeight: theme.typography.weights.medium as any,
  },
});