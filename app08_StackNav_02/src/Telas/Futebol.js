import React from 'react';
import { View, Text, FlatList, Image } from 'react-native';

import { styles } from '../styleSheet/estilos';

export default function Futebol() {

  const modalidades = [
    {
      id: '1',
      nome: 'Futebol de Campo',
      imagem: require('../img/futebol.jpg')
    },

    {
      id: '2',
      nome: 'Futsal',
      imagem: require('../img/futsal.jpg')
    },
  ];

  return (
    <View style={styles.fundo}>

      <FlatList
        data={modalidades}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (

          <View style={styles.itemLista}>

            <Image
              source={item.imagem}
              style={styles.imagemLista}
            />

            <Text style={styles.textoItem}>
              {item.nome}
            </Text>

          </View>
        )}
      />

    </View>
  );
}
