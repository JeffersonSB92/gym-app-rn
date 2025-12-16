import { Home } from "./src/app/Home";
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importe seus componentes
import { TrainingList } from './src/components/TrainingList'; // Ajuste o caminho

// 1. Cria a Pilha de Navegação
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // 2. O NavigationContainer deve envolver TUDO
    <NavigationContainer>
      
      {/* 3. O Navigator gerencia as telas */}
      <Stack.Navigator initialRouteName="Home">
        
        {/* Tela 1: Home */}
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ title: 'Meus Treinos' }}
        />

        {/* Tela 2: Lista de Exercícios (TrainingList) */}
        {/* O 'name' aqui DEVE ser igual ao que você usou no navigation.navigate('TrainingList') */}
        <Stack.Screen 
          name="TrainingList" 
          component={TrainingList} 
          options={{ title: 'Exercícios' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}