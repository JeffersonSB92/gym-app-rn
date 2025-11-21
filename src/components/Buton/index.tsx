import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";

import { styles } from "./styles";
import React from "react";

type Props = TouchableOpacityProps & {
  title: string,
}

// export function Button(props: Props) {
export function Button({title, ...rest }: Props) {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.8} {...rest}>
      {/* <Text style={styles.title}>{props.title}</Text> */}
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  )
}