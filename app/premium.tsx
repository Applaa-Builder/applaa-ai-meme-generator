import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image
} from 'react-native';
import { useRouter } from 'expo-router';
import { Check, X, Crown, Zap, Lock, Image as ImageIcon, Sparkles } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/constants/theme';
import Button from '@/components/Button';

export default function PremiumScreen() {
  const router = useRouter();
  
  const premiumFeatures = [
    {
      icon: <Lock size={20} color={theme.colors.primary} />,
      title: 'Premium Templates',
      description: 'Access to exclusive premium meme templates',
    },
    {
      icon: <ImageIcon size={20} color={theme.colors.primary} />,
      title: 'No Watermarks',
      description: 'Create memes without any watermarks',
    },
    {
      icon: <Sparkles size={20} color={theme.colors.primary} />,
      title: 'Advanced AI',
      description: 'Enhanced AI generation capabilities',
    },
    {
      icon: <Zap size={20} color={theme.colors.primary} />,
      title: 'Unlimited Creations',
      description: 'Create as many memes as you want',
    },
  ];
  
  const plans = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: '$4.99',
      period: 'per month',
      popular: false,
    },
    {
      id: 'yearly',
      name: 'Yearly',
      price: '$39.99',
      period: 'per year',
      popular: true,
      savings: 'Save 33%',
    },
  ];
  
  const handleClose = () => {
    router.back();
  };
  
  const handleSubscribe = (planId: string) => {
    // In a real app, we would implement subscription logic
    console.log('Subscribe to plan:', planId);
    router.back();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
        <X size={24} color={theme.colors.text} />
      </TouchableOpacity>
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <LinearGradient
            colors={['#6C5CE7', '#00CECE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerGradient}
          >
            <Crown size={40} color="white" />
            <Text style={styles.title}>Upgrade to Premium</Text>
            <Text style={styles.subtitle}>
              Unlock all features and create unlimited memes
            </Text>
          </LinearGradient>
        </View>
        
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Premium Features</Text>
          
          {premiumFeatures.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={styles.featureIcon}>
                {feature.icon}
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
              <Check size={20} color={theme.colors.success} />
            </View>
          ))}
        </View>
        
        <View style={styles.plansSection}>
          <Text style={styles.sectionTitle}>Choose a Plan</Text>
          
          <View style={styles.plansContainer}>
            {plans.map((plan) => (
              <TouchableOpacity 
                key={plan.id}
                style={[
                  styles.planCard,
                  plan.popular && styles.popularPlan
                ]}
                onPress={() => handleSubscribe(plan.id)}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularBadgeText}>Popular</Text>
                  </View>
                )}
                
                <Text style={styles.planName}>{plan.name}</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.planPrice}>{plan.price}</Text>
                  <Text style={styles.planPeriod}>{plan.period}</Text>
                </View>
                
                {plan.savings && (
                  <View style={styles.savingsBadge}>
                    <Text style={styles.savingsText}>{plan.savings}</Text>
                  </View>
                )}
                
                <Button
                  title="Subscribe"
                  variant={plan.popular ? 'primary' : 'outline'}
                  style={styles.subscribeButton}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.testimonialsSection}>
          <Text style={styles.sectionTitle}>What Users Say</Text>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.testimonialsList}
          >
            <View style={styles.testimonialCard}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200' }} 
                style={styles.testimonialAvatar} 
              />
              <Text style={styles.testimonialText}>
                "The premium templates are amazing! Worth every penny."
              </Text>
              <Text style={styles.testimonialAuthor}>Sarah K.</Text>
            </View>
            
            <View style={styles.testimonialCard}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200' }} 
                style={styles.testimonialAvatar} 
              />
              <Text style={styles.testimonialText}>
                "I love the AI generation feature. It makes creating memes so easy!"
              </Text>
              <Text style={styles.testimonialAuthor}>Mike T.</Text>
            </View>
          </ScrollView>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By subscribing, you agree to our Terms of Service and Privacy Policy.
            Subscription automatically renews unless auto-renew is turned off.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  closeButton: {
    position: 'absolute',
    top: theme.spacing.md,
    right: theme.spacing.md,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.small,
  },
  scrollContent: {
    paddingBottom: theme.spacing.xl,
  },
  header: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  headerGradient: {
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl,
    alignItems: 'center',
    ...theme.shadows.medium,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold as any,
    color: 'white',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.sizes.md,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  featuresSection: {
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold as any,
    marginBottom: theme.spacing.md,
    color: theme.colors.text,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold as any,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  featureDescription: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
  plansSection: {
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  plansContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  planCard: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadows.medium,
    position: 'relative',
    overflow: 'hidden',
  },
  popularPlan: {
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  popularBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderBottomLeftRadius: theme.borderRadius.md,
  },
  popularBadgeText: {
    color: 'white',
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.semibold as any,
  },
  planName: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold as any,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  priceContainer: {
    marginBottom: theme.spacing.md,
  },
  planPrice: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold as any,
    color: theme.colors.text,
  },
  planPeriod: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.subtext,
  },
  savingsBadge: {
    backgroundColor: 'rgba(52, 199, 89, 0.1)',
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  savingsText: {
    color: theme.colors.success,
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.semibold as any,
  },
  subscribeButton: {
    marginTop: theme.spacing.sm,
  },
  testimonialsSection: {
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  testimonialsList: {
    paddingBottom: theme.spacing.sm,
  },
  testimonialCard: {
    width: 250,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginRight: theme.spacing.md,
    ...theme.shadows.small,
    alignItems: 'center',
  },
  testimonialAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: theme.spacing.md,
  },
  testimonialText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
    fontStyle: 'italic',
  },
  testimonialAuthor: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold as any,
    color: theme.colors.primary,
  },
  footer: {
    paddingHorizontal: theme.spacing.md,
  },
  footerText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.subtext,
    textAlign: 'center',
  },
});