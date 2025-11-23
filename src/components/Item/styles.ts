import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        width: "90%",
        borderWidth: 1,
        borderColor: "#1F1F20",
        borderRadius: 20,
        marginVertical: 12,
        marginHorizontal: "auto"
        
    },
    items: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 6,
        paddingLeft: 8,
        paddingRight: 20
    },
    title: {
        fontSize: 18,
        fontWeight: 700,
    },
    selectedTitle: {
        fontSize: 18,
        fontWeight: 500,
        fontStyle: "italic",
        textDecorationLine: "line-through"
    }
})