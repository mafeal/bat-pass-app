import React from 'react';
import { TextInput } from 'react-native';

import { BatTextInputStyles } from './BatTextInputStyles';

interface BatTextInputProps {
    pass?: string;
}

export function BatTextInput(props: BatTextInputProps) {
    return (
        <TextInput
            style={BatTextInputStyles.inputer}
            placeholder="pass"
            value={props.pass}
        />
    );
}