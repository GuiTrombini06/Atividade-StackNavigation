import React, { useState } from 'react';

import { View, Text, Button, Image } from 'react-native';

import { Picker } from '@react-native-picker/picker';

import { useNavigation } from '@react-navigation/native';

import { estilosTela } from '../styleSheet/estilos';

export default function Tela03() {

  const nav = useNavigation();

  const [personagem, setPersonagem] = useState('Goku');

  return (

    <View style={[estilosTela.container, { backgroundColor: '#1a0000' }]}>

      <Text style={estilosTela.titulo}>
        Dragon Ball
      </Text>

      <Image
        source={require('../img/dragonball.jpg')}
        style={estilosTela.imagem}
      />

      <Picker
        selectedValue={personagem}
        onValueChange={(itemValue) => setPersonagem(itemValue)}
        style={{
          width: '100%',
          backgroundColor: '#fff',
        }}
      >

        <Picker.Item label="Goku" value="Goku" />
        <Picker.Item label="Vegeta" value="Vegeta" />
        <Picker.Item label="Gohan" value="Gohan" />

      </Picker>

      <Text style={estilosTela.descricao}>
        Personagem escolhido: {personagem}
      </Text>

      <View style={estilosTela.botoes}>

        <Button
          title="VOLTAR"
          onPress={() => nav.goBack()}
        />

        <Button
          title="PRÓXIMO"
          onPress={() => nav.navigate('Tela04')}
        />

      </View>

    </View>
  );
}
