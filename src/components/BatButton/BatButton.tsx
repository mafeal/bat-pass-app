import React from 'react';
import { Text, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { BatButtonStyles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../../services/passwordService';

export function BatButton() {

    const [pass, setPass] = React.useState('');

    function handleGeneratePress() {
        let generatedToken = generatePass();
        setPass(generatedToken);
    } 

    function handleCopyButton() {
        Clipboard.setStringAsync(pass);
    }
    
    return (
        <>
            <BatTextInput pass={pass} />
            <Pressable onPress={() => handleGeneratePress} style={BatButtonStyles.button}>
                <Text style={BatButtonStyles.text}>GENERATE</Text>
            </Pressable>
            <Pressable onPress={() => handleCopyButton} style={BatButtonStyles.button}>
                <Text style={BatButtonStyles.text}>COPY</Text>
            </Pressable>
        </>
    );
}