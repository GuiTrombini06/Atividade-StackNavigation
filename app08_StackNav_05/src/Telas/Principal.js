import { View, Text, Button, Image } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import { estilosPrincipal } from '../styleSheet/estilos';

export default function Principal() {

  const nav = useNavigation();

  return (

    <View style={estilosPrincipal.container}>

      <Text style={estilosPrincipal.titulo}>
        ANIMES🌸
      </Text>

      <Image
        source={require('../img/anime.jpg')}
        style={estilosPrincipal.imagem}
      />

      <Text style={estilosPrincipal.nomeApp}>
        ANIMEVERSE
      </Text>

      <Button
        title="ENTRAR"
        onPress={() => nav.navigate('Tela01')}
        color="#e91e8c"
      />

      <Text style={estilosPrincipal.rodape}>
        Guilherme Trombini de Castro - 2026
      </Text>

    </View>
  );
}
