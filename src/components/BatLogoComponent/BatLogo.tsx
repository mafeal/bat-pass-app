import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './BatLogoStyles';
const batLogo = require('../../../assets/bat-logo.png');

export function BatLogo() {
  return (
    <>
        <Text style={styles.title}>BAT PASS GENERATOR</Text>
          <Image
            style={styles.image}
          source={batLogo}
        />
    </>
  );
}