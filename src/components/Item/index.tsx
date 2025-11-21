import { Text, TouchableOpacity, View } from "react-native"
import { styles } from "./styles"
import { CircleDashed, CircleCheck, Dumbbell } from "lucide-react-native"
import { useState } from "react"

type ItemData = {
    title: string
    reps: string
    kilo: number

}

export function Item({ title, reps, kilo }: ItemData) {
    const [checked, setChecked] = useState(false); // estado local

    function toggleChecked() {
        setChecked(!checked);
    }

    return (
        <View style={styles.container}>
            <View style={styles.items}>
                <Dumbbell size={30} />
                {checked ? (
                    <>
                        <View>
                            <Text style={styles.selectedTitle}>{title}</Text>
                            <Text>{reps}     {kilo} KG</Text>
                        </View>
                        <View>
                        </View>
                        <View>
                            <TouchableOpacity onPress={toggleChecked}>
                                <CircleCheck color="#00C851" size={30} />
                            </TouchableOpacity>
                        </View>
                    </>
                ) : (
                    <>
                        <View>
                            <Text style={styles.title}>{title}</Text>
                            <Text>{reps}     {kilo} KG</Text>
                        </View>
                        <View>
                        </View>
                        <View>
                            <TouchableOpacity onPress={toggleChecked}>
                                <CircleDashed color="#999" size={30} />
                            </TouchableOpacity>
                        </View>
                    </>

                )}
                {/* <View>
                    <Text style={styles.title}>{title}</Text>
                    <Text>{reps}     {kilo} KG</Text>
                </View>
                <View>
                </View>
                <View>
                    <TouchableOpacity onPress={toggleChecked}>

                        <CircleCheck color="#00C851" />

                        <CircleDashed color="#999" />

                    </TouchableOpacity>
                </View> */}
            </View>
        </View>

    )
}