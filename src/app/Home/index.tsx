import { Image, View } from "react-native";

import { styles } from "./styles";
import { Dumbbell } from "lucide-react-native";
import { TrainingList } from "@/components/TrainingList";

export function Home() {
    return (
        <View style={styles.container}>
            {/* <Dumbbell size={120} color="#FFF" /> */}
            <View>
            <Image 
                source={require("../../../assets/icon.png")}
                style={{ width: 150, height: 150, borderRadius: 20 }}
            />
            </View>

            <TrainingList />
        </View>
    )
}