import { Text, View, FlatList, Alert } from "react-native";
import { styles } from "./style";
import { Button } from "../Buton";
import { Item } from "../Item";
import { Input } from "../Input";

import { exercicesStorage, ExerciceStorage } from "@/storage/exercicesStorage";
import { useState, useEffect } from "react";

export function TrainingList() {
  const [items, setItems] = useState<ExerciceStorage[]>([]);
  const [title, setTitle] = useState("");
  const [reps, setReps] = useState("");
  const [kilo, setKilo] = useState("");

  useEffect(() => {
    getData();
  }, []);

  async function getData() {
    const data = await exercicesStorage.get();
    setItems(data);
  }

  async function handleAdd() {
    if (!title.trim()) {
      return Alert.alert("Adicionar", "Informe a descrição para adicionar.");
    }

    const newItem = {
      id: Math.random().toString(36).substring(2),
      title,
      reps,
      kilo,
    };

    const updated = await exercicesStorage.add(newItem);
    setItems(updated); // <-- ATUALIZA A LISTA NA TELA

    setTitle("");
    setReps("");
    setKilo("");
  }

  async function handleEdit(id: string, updated: any) {
    const updatedList = await exercicesStorage.update(id, updated);
    setItems(updatedList);
  }

  async function handleRemove(id: string) {
    try {
      await exercicesStorage.remove(id)
      const updated = await exercicesStorage.get();
      setItems(updated);
    } catch (err) {
      console.log(err)
      Alert.alert("Remover", "Não foi possível remover o item.")
    }
  }

  async function onClear() {
    try {
      await exercicesStorage.clear();
      setItems([]);
    } catch (err) {
      console.log(err);
      Alert.alert("Erro", "Não foi possível remover todos os exercícios.");
    }
  }
  return (
    <View style={styles.container}>
      <View>
        <Input
          style={{
            borderColor: "#000",
            borderWidth: 0.51,
            marginLeft: 24,
            marginRight: 24,
            borderRadius: 6,
          }}
          placeholder="Nome do Exercício"
          onChangeText={setTitle}
          value={title}
        />
        <View
          style={{
            flexDirection: "row",
            gap: 6,
            paddingLeft: 24,
            paddingRight: 30,
            marginTop: 12,
            marginBottom: 24,
          }}
        >
          <Input
            style={{
              borderColor: "#000",
              borderWidth: 0.51,
              borderRadius: 6,
              width: "50%",
            }}
            placeholder="Repetições"
            onChangeText={setReps}
            value={reps}
          />
          <Input
            style={{
              borderColor: "#000",
              borderWidth: 0.51,
              borderRadius: 6,
              width: "50%",
            }}
            placeholder="Peso"
            onChangeText={setKilo}
            value={kilo}
          />
        </View>
      </View>
      <View style={styles.buttonWrapper}>
        <Button title="Adicionar Exercício" onPress={handleAdd} />
        <Button title="Limpar" onPress={onClear} />
      </View>
      {
        items.length === 0 ? (
          <View>
            <Text style={styles.empty}>Nenhum exercício cadastrado.</Text>
          </View>
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.title}
            renderItem={({ item }) => (
              <Item title={item.title} reps={item.reps} kilo={item.kilo} onEdit={(updated) => handleEdit(item.id, updated)} onRemove={() => handleRemove(item.id)} />
            )}
          ></FlatList>
        )
      }
    </View>
  );
}
