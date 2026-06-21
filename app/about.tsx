import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const About = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Про мене</Text>

        <View style={styles.avatarContainer}>
          <Image 
            source={{ uri: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80" }} 
            style={styles.avatar} 
          />
        </View>

        <Text style={styles.bio}>
          Привіт! Мене звати Розробник. Я обожнюю створювати сучасні та стильні інтерфейси, експериментувати з вебтехнологіями та досліджувати світ мобільної розробки. Вирішив вивчати React Native, оскільки це потужний інструмент для швидкого створення кросплатформених застосунків з красивим UI. Окрім кодингу, я захоплююся вирощуванням рослин, кастомним дизайном речей та атмосферними іграми.
        </Text>

        <Text style={styles.sectionTitle}>🛠️ Інтереси та навички</Text>

        <View style={styles.skillTagContainer}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Садівництво</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Шиття</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}> Малювання</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Читання</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121214',
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#bb86fc',
    marginBottom: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#ff79c6',
  },
  bio: {
    fontSize: 16,
    color: '#e1e1e6',
    lineHeight: 24,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#03dac6',
    marginBottom: 15,
  },
  skillTagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tag: {
    backgroundColor: '#1a1a1e',
    borderColor: '#bb86fc',
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: {
    color: '#e1e1e6',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default About;