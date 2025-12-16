import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { trainingsStorage, TrainingStorage } from '@/storage/trainingStorage';

interface AddWorkoutProps {
    visible: boolean;
    onClose: () => void;
    onSave: (title: string) => void;
}

export default function AddWorkout({ visible, onClose, onSave }: AddWorkoutProps) {
    const [title, setTitle] = useState('');

    const handleSave = () => {
        if (!title.trim()) {
            Alert.alert("Erro", "Digite um nome.");
            return;
        }
        onSave(title); // Envia o dado para o pai
        setTitle('');  // Limpa o input
        onClose();          // Fecha a modal
    };

    const handleCancel = () => {
        setTitle('');
        onClose();
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={handleCancel}
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <Text style={styles.title}>Novo Treino</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Nome do treino"
                        value={title}
                        onChangeText={setTitle}
                        autoFocus={visible} // Foca automaticamente quando abre
                    />

                    <View style={styles.buttonsRow}>
                        <TouchableOpacity onPress={handleCancel} style={[styles.btn, styles.btnCancel]}>
                            <Text style={styles.textStyle}>Cancelar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleSave} style={[styles.btn, styles.btnAdd]}>
                            <Text style={styles.textStyle}>Adicionar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    centeredView: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
    modalView: { margin: 20, backgroundColor: 'white', borderRadius: 20, padding: 35, elevation: 5 },
    title: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 20 },
    buttonsRow: { flexDirection: 'row', justifyContent: 'space-between' },
    btn: { padding: 10, borderRadius: 10, width: '45%', alignItems: 'center' },
    btnCancel: { backgroundColor: '#FF5252' },
    btnAdd: { backgroundColor: '#4CAF50' },
    textStyle: { color: 'white', fontWeight: 'bold' }
});