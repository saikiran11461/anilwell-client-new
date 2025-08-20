
import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"
import { useColors } from '../contexts/ThemeContext'
import Header from '../components/HeaderComponent/Header'

const HomeScreen = () => {
  const colors = useColors()

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />
      
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
})

export default HomeScreen