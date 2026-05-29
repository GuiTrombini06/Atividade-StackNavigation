import { View, Text, Button, Image } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { estilosTela } from '../styleSheet/estilos';

export default function Tela04() {

  const nav = useNavigation();

  return (

    <View style={[estilosTela.container, { backgroundColor: '#0a0a0a' }]}>

      <Text style={estilosTela.titulo}>
        Attack on Titan
      </Text>

      <Image
        source={require('../img/aot.jpg')}
        style={estilosTela.imagem}
      />

      <Text style={estilosTela.descricao}>
        ⚔️ Um dos animes mais aclamados da história.
      </Text>

      <Text style={estilosTela.descricao}>
        🏯 Ambientado em um mundo pós-apocalíptico.
      </Text>

      <Text style={estilosTela.descricao}>
        🌍 Final marcou gerações de fãs.
      </Text>

      <Button
        title="VOLTAR AO INÍCIO"
        onPress={() => nav.navigate('Principal')}
      />

    </View>
  );
}
