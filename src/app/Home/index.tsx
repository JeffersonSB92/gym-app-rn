import { View } from "react-native";

import { styles } from "./styles";
import { Dumbbell } from "lucide-react-native";
import { TrainingList } from "@/components/TrainingList";

export function Home() {
    return (
        <View style={styles.container}>
            <Dumbbell size={120} color="#FFF" />

            <TrainingList />
        </View>
    )
}