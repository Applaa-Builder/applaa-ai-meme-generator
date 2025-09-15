import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TextInput, 
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Sparkles, Image as ImageIcon, Download, Share2 } from 'lucide-react-native';
import { useMemeStore } from '@/store/memeStore';
import { theme } from '@/constants/theme';
import Button from '@/components/Button';
import { generateMemeText } from '@/services/aiService';

export default function CreateScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { idea, challengeId } = params;
  
  const { 
    currentTemplate, 
    templates, 
    addMeme, 
    incrementStreak, 
    isLoading, 
    error,
    resetError
  } = useMemeStore(state => ({
    currentTemplate: state.currentTemplate,
    templates: state.templates,
    addMeme: state.addMeme,
    incrementStreak: state.incrementStreak,
    isLoading: state.isLoading,
    error: state.error,
    resetError: state.resetError
  }));
  
  const [selectedTemplate, setSelectedTemplate] = useState(currentTemplate || templates[0]);
  const [texts, setTexts] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [prompt, setPrompt] = useState(idea as string || '');
  
  useEffect(() => {
    if (selectedTemplate) {
      // Initialize text fields based on template
      setTexts(Array(selectedTemplate.textFields).fill(''));
    }
  }, [selectedTemplate]);
  
  useEffect(() => {
    if (idea) {
      handleGenerateText();
    }
  }, [idea]);
  
  const handleTextChange = (text: string, index: number) => {
    const newTexts = [...texts];
    newTexts[index] = text;
    setTexts(newTexts);
  };
  
  const handleGenerateText = async () => {
    if (!prompt) {
      Alert.alert('Please enter a prompt for the AI');
      return;
    }
    
    setIsGenerating(true);
    try {
      const generatedTexts = await generateMemeText(prompt);
      
      // Make sure we have the right number of text fields
      const adjustedTexts = generatedTexts.slice(0, selectedTemplate.textFields);
      while (adjustedTexts.length < selectedTemplate.textFields) {
        adjustedTexts.push('');
      }
      
      setTexts(adjustedTexts);
    } catch (error) {
      console.error('Error generating text:', error);
      Alert.alert('Failed to generate text', 'Please try again');
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleSaveMeme = async () => {
    // Validate that at least one text field is filled
    if (texts.every(text => !text)) {
      Alert.alert('Please add some text to your meme');
      return;
    }
    
    resetError('creating');
    
    try {
      // In a real app, we would actually generate the meme image here
      const memeData = {
        templateId: selectedTemplate.id,
        imageUrl: selectedTemplate.imageUrl,
        texts: texts,
        userId: 'user1', // Replace with actual user ID
        username: 'MemeCreator',
        challengeId: challengeId as string || undefined,
      };
      
      await addMeme(memeData);
      incrementStreak();
      
      router.replace('/');
      
      // Show success message
      Alert.alert('Meme Created!', 'Your meme has been saved and shared to your profile.');
    } catch (err) {
      Alert.alert('Error', 'Failed to create meme. Please try again.');
    }
  };
  
  const handleShare = () => {
    // In a real app, we would implement sharing functionality
    Alert.alert('Share', 'Sharing functionality would be implemented here');
  };
  
  if (!selectedTemplate) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.promptContainer}>
          <TextInput
            style={styles.promptInput}
            placeholder="Enter a prompt for AI generation..."
            value={prompt}
            onChangeText={setPrompt}
            placeholderTextColor={theme.colors.subtext}
          />
          <Button
            title="Generate"
            icon={<Sparkles size={18} color="white" />}
            onPress={handleGenerateText}
            loading={isGenerating}
            size="small"
            style={styles.generateButton}
          />
        </View>
        
        <View style={styles.memePreview}>
          <Image 
            source={{ uri: selectedTemplate.imageUrl }} 
            style={styles.templateImage} 
            resizeMode="contain"
          />
          {texts.map((text, index) => (
            <View 
              key={index} 
              style={[
                styles.textOverlay, 
                index === 0 ? styles.topText : 
                index === texts.length - 1 ? styles.bottomText : 
                styles.middleText
              ]}
            >
              <Text style={styles.memeText}>{text || 'Add text here'}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.textInputsContainer}>
          {texts.map((text, index) => (
            <TextInput
              key={index}
              style={styles.textInput}
              placeholder={`Text ${index + 1}`}
              value={text}
              onChangeText={(newText) => handleTextChange(newText, index)}
              placeholderTextColor={theme.colors.subtext}
            />
          ))}
        </View>
        
        <View style={styles.actions}>
          <Button
            title="Save Meme"
            icon={<Download size={18} color="white" />}
            onPress={handleSaveMeme}
            loading={isLoading.creating}
            style={styles.saveButton}
          />
          
          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Share2 size={22} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.templateSelector}>
          <Text style={styles.sectionTitle}>Choose Template</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.templateList}
          >
            {templates.filter(t => !t.isPremium).map(template => (
              <TouchableOpacity
                key={template.id}
                style={[
                  styles.templateItem,
                  selectedTemplate.id === template.id && styles.selectedTemplateItem
                ]}
                onPress={() => setSelectedTemplate(template)}
              >
                <Image 
                  source={{ uri: template.imageUrl }} 
                  style={styles.templateThumb} 
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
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
  promptContainer: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  promptInput: {
    flex: 1,
    height: 44,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.text,
    marginRight: theme.spacing.sm,
    ...theme.shadows.small,
  },
  generateButton: {
    height: 44,
  },
  memePreview: {
    position: 'relative',
    width: '100%',
    aspectRatio: 1,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
    ...theme.shadows.medium,
  },
  templateImage: {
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
  textInputsContainer: {
    marginBottom: theme.spacing.md,
  },
  textInput: {
    height: 44,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.small,
  },
  actions: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
  },
  saveButton: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  shareButton: {
    width: 44,
    height: 44,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.small,
  },
  templateSelector: {
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.bold as any,
    marginBottom: theme.spacing.sm,
    color: theme.colors.text,
  },
  templateList: {
    paddingBottom: theme.spacing.sm,
  },
  templateItem: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing.sm,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedTemplateItem: {
    borderColor: theme.colors.primary,
  },
  templateThumb: {
    width: '100%',
    height: '100%',
  },
});