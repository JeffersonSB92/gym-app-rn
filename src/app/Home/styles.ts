import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        // alignItems: "center",
        // backgroundColor: "#1F1F20",
        backgroundColor: "#FFF",
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 20,
    },
    icon: {
        // flex: 1,
        alignItems: "center",
        width: '100%',
        marginTop: 40,
        marginBottom: 80,
    },
    addButton: {
        // flex: 1,
        alignItems: "center",
        width: '100%',
        marginBottom: 30,
    },
    listContainer: {
        flex: 1, // Importante para a FlatList ocupar o resto da tela
    },
    empty: {
        color: '#999',
        textAlign: 'center',
        marginTop: 20,
        fontSize: 14,
    }
})