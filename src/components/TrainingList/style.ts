import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      width: "100%",
      backgroundColor: "#DCE0E6",
      borderTopLeftRadius: 18,
      borderTopRightRadius: 18,
      paddingTop: 24,
      paddingBottom: 60,
      marginTop: 40,
    },
  
    buttonWrapper: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      paddingRight: 24,
      paddingLeft: 24,
      marginBottom: 24,
    },
  
    button: {
      width: 200,
      backgroundColor: "#FFF",
    },
    empty: {
    fontSize: 16,
    color: "#808080",
    textAlign: "center",
    }
  });
  