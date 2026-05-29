import { View, Text, Button, Image, FlatList } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { estilosTela } from '../styleSheet/estilos';

export default function Tela01() {

  const nav = useNavigation();

  const curiosidades = [
    { id: '1', texto: '🌊 Anime criado por Hayao Miyazaki' },
    { id: '2', texto: '🏆 Venceu o Oscar de Melhor Animação em 2003' },
    { id: '3', texto: '✨ Produzido pelo Studio Ghibli' },
  ];

  return (

    <View style={[estilosTela.container, { backgroundColor: '#0d0221' }]}>

      <Text style={estilosTela.titulo}>
        A Viagem de Chihiro
      </Text>

      <Image
        source={require('../img/chihiro.jpg')}
        style={estilosTela.imagem}
      />

      <FlatList
        data={curiosidades}
        style={estilosTela.lista}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => (
          <View style={estilosTela.item}>
            <Text style={estilosTela.itemTexto}>
              {item.texto}
            </Text>
          </View>
        )}
      />

      <View style={estilosTela.botoes}>

        <Button
          title="VOLTAR"
          onPress={() => nav.goBack()}
        />

        <Button
          title="PRÓXIMO"
          onPress={() => nav.navigate('Tela02')}
        />

      </View>

    </View>
  );
}
