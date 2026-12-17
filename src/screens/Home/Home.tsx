import React from 'react';
import { Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import homeStyles from './HomeStyles';
import { BatLogo } from '../../components/BatLogoComponent/BatLogo';
import { BatTextInput } from '../../components/BatTextInput/BatTextInput';
import { BatButton } from '../../components/BatButton/BatButton';

export default function Home() {
  return (
    <View style={homeStyles.appContainer}>
      <View style={homeStyles.logoContainer}>
        <BatLogo />
      </View>
      <View style={homeStyles.inputContainer}>
        <BatButton />
      </View>
      <Text>Home works!</Text>

      <StatusBar style="light" />
    </View>
  );
}