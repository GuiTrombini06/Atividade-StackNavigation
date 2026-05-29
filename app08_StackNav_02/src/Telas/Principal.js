import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { styles } from '../styleSheet/estilos';

export default function Principal() {

  const nav = useNavigation();

  return (
    <View style={styles.fundo}>

      <View style={styles.cabecalho}>
        <Text style={styles.titulo}>⚽ SportsApp</Text>

        <Image
          source={require('../img/logo.jpg')}
          style={styles.imagem}
        />
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => nav.navigate('Futebol')}
      >
        <Text style={styles.botaoTexto}>Futebol</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => nav.navigate('Lutas')}
      >
        <Text style={styles.botaoTexto}>Lutas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => nav.navigate('Bebidas')}
      >
        <Text style={styles.botaoTexto}>Bebidas Esportivas</Text>
      </TouchableOpacity>

    </View>
  );
}
