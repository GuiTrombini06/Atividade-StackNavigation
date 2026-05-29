import React, { useState } from 'react';
import { View, Text, Image } from 'react-native';

import { Picker } from '@react-native-picker/picker';

import { styles } from '../styleSheet/estilos';

export default function Bebidas() {

  const [bebida, setBebida] = useState('Isotônico');

  function retornaImagem() {

    if (bebida === 'Isotônico') {
      return require('../img/isotonico.png');
    }

    if (bebida === 'Whey Shake') {
      return require('../img/whey.jpg');
    }

    if (bebida === 'Água de Coco') {
      return require('../img/aguadecoco.jpg');
    }

    return require('../img/energetico.png');
  }

  return (
    <View style={styles.fundo}>

      <Picker
        selectedValue={bebida}
        onValueChange={(itemValue) => setBebida(itemValue)}
        style={styles.picker}
      >

        <Picker.Item label="Isotônico" value="Isotônico" />
        <Picker.Item label="Whey Shake" value="Whey Shake" />
        <Picker.Item label="Água de Coco" value="Água de Coco" />
        <Picker.Item label="Energético" value="Energético" />

      </Picker>

      <View style={{ alignItems: 'center' }}>

        <Image
          source={retornaImagem()}
          style={styles.imagemLista}
        />

        <Text style={{
          fontSize: 24,
          marginTop: 20
        }}>
          💧 {bebida}
        </Text>

      </View>

    </View>
  );
}
