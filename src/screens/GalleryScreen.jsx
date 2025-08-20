import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const GalleryScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Gallery</Text>
        <Text style={styles.subtitle}>Browse our photo gallery</Text>
        <Text style={styles.description}>
          Explore our collection of beautiful images and showcase of our work.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#E85A00',
  },
  subtitle: {
    fontSize: 18,
    color: '#9CA3AF',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default GalleryScreen;
