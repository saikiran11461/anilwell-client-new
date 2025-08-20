import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const ServicesScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Services</Text>
        <Text style={styles.subtitle}>Our professional services</Text>
        <Text style={styles.description}>
          Discover the wide range of professional services we offer to meet your needs.
        </Text>
        
        <View style={styles.serviceList}>
          <Text style={styles.serviceItem}>• Professional Consultation</Text>
          <Text style={styles.serviceItem}>• Custom Solutions</Text>
          <Text style={styles.serviceItem}>• Maintenance & Support</Text>
          <Text style={styles.serviceItem}>• Emergency Services</Text>
        </View>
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
    marginBottom: 30,
  },
  serviceList: {
    alignItems: 'flex-start',
  },
  serviceItem: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 10,
    lineHeight: 24,
  },
});

export default ServicesScreen;
