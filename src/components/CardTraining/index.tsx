import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Dumbbell, Trash2 } from "lucide-react-native"; // Opcional: ícone para ficar bonito

// Definindo o tipo das propriedades que o Card recebe
type Props = {
  title: string;
  onRemove: () => void;
  onOpen: () => void;
}

export function Card({ title, onRemove, onOpen }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={onOpen} activeOpacity={0.7}>
      <View style={styles.iconContainer}>
        <Dumbbell size={24} color="#FFF" />
      </View>
      
      <Text style={styles.title}>
        {title}
      </Text>

      <TouchableOpacity onPress={onRemove} style={styles.buttonRemove}>
         <Trash2 size={24} color="#FF5252" /> 
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#29292E", // Cor de fundo do card (exemplo escuro)
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 6,
    marginBottom: 12, // Espaço entre os cards
    elevation: 2, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 }
  },
  iconContainer: {
    marginRight: 16,
    backgroundColor: "#00B37E", // Cor destaque
    padding: 8,
    borderRadius: 4
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: "#FFF", // Cor do texto
    fontWeight: "bold",
  },
  buttonRemove: {
    padding: 8,
  }
});