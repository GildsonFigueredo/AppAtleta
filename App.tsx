import { Text, SafeAreaView, StyleSheet, View, Image } from 'react-native';
import Lp from './ListaPlana';

// You can import supported modules from npm
//import { Card } from 'react-native-paper';

// or any files within the Snack
//import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
     <View style={styles.container}>
       <Image source={require('./assets/sport2.png')} style={styles.logo}/>
       <Text style={styles.baseText}>Aplicativo Atleta</Text>
       <Text>Relação de Peso (Kg) e Altura (m) </Text>
       <Lp></Lp>


     </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    alignItems: 'center',
    padding: 8,
    marginTop:70,
    marginBottom:50,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logo: {
    width: 240,
    height:100,
    resizeMode: 'contain',
    marginTop:90,
  },
  baseText:{
    fontSize:25,
    fontWeight:'bold',
  }
});
