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
    },
    icons: {
        flexDirection: "row",
        gap: 24
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        marginBottom: 10,
        borderRadius: 6
    },
    
    cancelButton: {
        flex: 1,
        backgroundColor: "red",
        padding: 12,
        borderRadius: 6,
        alignItems: "center"
    },
    
    saveButton: {
        flex: 1,
        backgroundColor: "#2ecc71",
        padding: 12,
        borderRadius: 6,
        alignItems: "center"
    },
    
    checkedTitle: {
        textDecorationLine: "line-through",
        fontStyle: "italic",
        fontSize: 18
    },
})