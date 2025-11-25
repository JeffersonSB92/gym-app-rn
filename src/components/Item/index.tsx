import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import { CircleDashed, CircleCheck, Trash2, PenLine } from "lucide-react-native";
import { useState } from "react";

type ItemData = {
  title: string;
  reps: string;
  kilo: string;
  onRemove: () => void;
  onEdit: (updated: { title: string; reps: string; kilo: string }) => void;
};

export function Item({ title, reps, kilo, onRemove, onEdit }: ItemData) {
  const [checked, setChecked] = useState(false) // estado local
  const [modalVisible, setModalVisible] = useState(false)

  const [editTitle, setEditTitle] = useState(title);
  const [editReps, setEditReps] = useState(reps);
  const [editKilo, setEditKilo] = useState(String(kilo));

  function toggleChecked() {
    setChecked(!checked);
  }

  function handleSave() {
    onEdit({
        title: editTitle,
        reps: editReps,
        kilo: editKilo
    });

    setModalVisible(false);
}

  return (
    <View style={styles.container}>
      <View style={styles.items}>
        {checked ? (
          <>
            <View>
              <TouchableOpacity onPress={toggleChecked}>
                <CircleCheck color="#00C851" size={30} />
              </TouchableOpacity>
            </View>
            <View>
              <Text style={styles.selectedTitle}>{title}</Text>
              <Text>
                {reps} {kilo} KG
              </Text>
            </View>
            <View></View>
          </>
        ) : (
          <>
            <View>
              <TouchableOpacity onPress={toggleChecked}>
                <CircleDashed color="#999" size={30} />
              </TouchableOpacity>
            </View>
            <View>
              <Text style={styles.title}>{title}</Text>
              <Text>
                {reps} {kilo} KG
              </Text>
            </View>
            <View></View>
          </>
        )}
        <View style={styles.icons}>
          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <PenLine size={24} color="blue" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onRemove}>
            <Trash2 size={24} color="red" />
          </TouchableOpacity>
        </View>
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
      <Modal visible={modalVisible} transparent animationType="slide">
                <View style={{
                    flex: 1,
                    backgroundColor: "rgba(0,0,0,0.6)",
                    justifyContent: "center",
                    padding: 20
                }}>
                    <View style={{
                        backgroundColor: "#FFF",
                        padding: 20,
                        borderRadius: 12
                    }}>

                        <Text style={{ fontSize: 20, marginBottom: 12 }}>
                            Editar Exercício
                        </Text>

                        <TextInput
                            style={styles.input}
                            value={editTitle}
                            onChangeText={setEditTitle}
                            placeholder="Título"
                        />

                        <TextInput
                            style={styles.input}
                            value={editReps}
                            onChangeText={setEditReps}
                            placeholder="Repetições"
                        />

                        <TextInput
                            style={styles.input}
                            value={editKilo}
                            onChangeText={setEditKilo}
                            placeholder="Peso"
                        />

                        <View style={{ flexDirection: "row", gap: 12, marginTop: 14 }}>
                            <TouchableOpacity
                                onPress={handleSave}
                                style={styles.saveButton}
                            >
                                <Text style={{ color: "#FFF" }}>Salvar</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                style={styles.cancelButton}
                            >
                                <Text style={{ color: "#FFF" }}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>

                    </View>
                </View>
            </Modal>
    </View>
  );
}
