/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import Navigation from './src/navigations/Navigation';
import { ThemeProvider } from './src/contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider theme="light">
      <Navigation />
    </ThemeProvider>
  );
}

export default App;
