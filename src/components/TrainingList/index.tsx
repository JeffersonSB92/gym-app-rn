import { Text, View, FlatList } from "react-native";
import { styles } from "./style";
import { Button } from "../Buton";
import { Item } from "../Item";
import { Input } from "../Input";

export function TrainingList() {
    let exerciceLists = [
        {
            title: "Supino Máquina",
            reps: "3X15",
            kilos: 40,
        },
        {
            title: "Voador",
            reps: "3X15",
            kilos: 0,
        },
        {
            title: "Puxada Frente",
            reps: "3X15",
            kilos: 0,
        },
        {
            title: "Remada Baixa",
            reps: "3X15",
            kilos: 0,
        },
        {
            title: "Elevação Lateral",
            reps: "3X10",
            kilos: 0,
        },
        {
            title: "Rosca Direta",
            reps: "3X15",
            kilos: 0,
        },
        {
            title: "Rosca Tríceps",
            reps: "3X15",
            kilos: 0,
        },
        {
            title: "Extensora",
            reps: "3X15",
            kilos: 0,
        },
        {
            title: "Leg Press Horizontal",
            reps: "3X15",
            kilos: 0,
        },
        {
            title: "Panturrilha em Pé",
            reps: "3X10",
            kilos: 0,
       },
    ]
    return (
        <View style={styles.container}>
            <View>
                <Input style={{ borderColor: "#000", borderWidth:0.51, marginLeft: 24, marginRight: 24, borderRadius: 6}} placeholder="Nome do Exercício" />
                <View style={{ flexDirection: "row", flex:1, gap: 6, paddingLeft: 24, paddingRight: 30, marginTop: 12, marginBottom: 24 }}>
                    <Input style={{ borderColor: "#000", borderWidth:0.51, borderRadius: 6, width: "50%"}} placeholder="Repetições" />
                    <Input style={{ borderColor: "#000", borderWidth:0.51, borderRadius: 6, width: "50%"}} placeholder="Peso" />
                </View>
            </View>
            <View style={styles.buttonWrapper}>
                <Button title="Adicionar Exercício" />
                <Button title="Limpar" />
            </View>
            <FlatList
                data={exerciceLists}
                keyExtractor={(item) => item.title}
                renderItem={({item}) => (
                    <Item title={item.title} reps={item.reps} kilo={item.kilos} />
                )}
            >

            </FlatList>            
        </View>
    )
}