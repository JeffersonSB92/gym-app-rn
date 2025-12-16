import { Image, View, Text, Alert, FlatList } from "react-native";

import { styles } from "./styles";
import { Dumbbell } from "lucide-react-native";
import { TrainingList } from "@/components/TrainingList";
import { Button } from "@/components/Buton";
import AddWorkout from "@/components/AddWorkout";
import { useEffect, useState } from "react";
import { trainingsStorage, TrainingStorage } from "@/storage/trainingStorage";
import { Card } from "@/components/CardTraining";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
    Home: undefined; // A Home não recebe parâmetros
    TrainingList: { workoutId: string; workoutName: string }; // A TrainingList recebe esses dois
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export function Home() {
    const [items, setItems] = useState<TrainingStorage[]>([]);
    const [modalVisible, setModalVisible] = useState(false);

    const navigation = useNavigation<HomeScreenNavigationProp>();

    useEffect(() => {
        getData();
      }, []);
    
      async function getData() {
        const data = await trainingsStorage.get();
        setItems(data);
      }

    const salvarTreino = async (nomeDoTreino: string) => {
        if (nomeDoTreino.trim().length === 0) {
            return Alert.alert("Ops", "Informe o nome do treino");
        }

        const novoTreino: TrainingStorage = {
            id: Math.random().toString(36).substring(2),
            title: nomeDoTreino
        }

        try {
            // 1. Salva no Storage Local (persistência)
            // OBS: Estou assumindo que seu storage tem um método 'save' ou 'create'
            // Se o seu método espera o array todo, mude a lógica aqui.
            await trainingsStorage.add(novoTreino); 

            // 2. Atualiza o Estado Visual (para aparecer na tela na hora)
            setItems(prevState => [...prevState, novoTreino]);
            
            // 3. Fecha a modal (opcional, mas recomendado)
            setModalVisible(false);

        } catch (error) {
            console.log(error);
            Alert.alert("Erro", "Não foi possível salvar o treino.");
        }
    }

    const handleRemove = (id: string) => {
        Alert.alert("Remover", "Deseja remover este treino?", [
            { text: "Não", style: "cancel" },
            { 
                text: "Sim", 
                onPress: async () => {
                    try {
                        // 1. Remove do Storage Local
                        await trainingsStorage.remove(id);

                        // 2. Remove do Estado Visual
                        setItems(prevState => prevState.filter(training => training.id !== id));
                    } catch (error) {
                        console.log(error);
                        Alert.alert("Erro", "Não foi possível remover.");
                    }
                } 
            }
        ]);
    }

    const handleOpenTraining = (item: TrainingStorage) => {
        // 'TrainingList' deve ser o nome que você definiu nas suas rotas (Stack.Screen name="TrainingList" ...)
        navigation.navigate('TrainingList', { 
            workoutId: item.id,
            workoutName: item.title 
        });
    }

    return (

        <View style={styles.container}>
            <View style={styles.icon}>
                <Image
                    source={require("../../../assets/icon.png")}
                    style={{ width: 150, height: 150, borderRadius: 20 }}
                />
            </View>

            <View style={styles.addButton}>
                <Button title="Adicionar Treino" onPress={() => setModalVisible(true)} />
                <AddWorkout visible={modalVisible} onClose={() => setModalVisible(false)} onSave={salvarTreino} />
            </View>

            <View style={styles.listContainer}>
                <FlatList
                    data={items}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <Card title={item.title} onRemove={() => handleRemove(item.id)} onOpen={() => handleOpenTraining(item)}/>
                    )}
                    ListEmptyComponent={() => (
                        <Text style={styles.empty}>
                            Nenhum exercício cadastrado. Adicione um treino acima.
                        </Text>
                    )}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 50 }}
                />
            </View>
        </View>
    )
}