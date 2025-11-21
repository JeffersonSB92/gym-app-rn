import { TextInput, TextInputProps } from "react-native";

import React from "react";

export function Input({ ...res }: TextInputProps) {
    return <TextInput 
    placeholderTextColor="#74798B"
    {...res} />
}