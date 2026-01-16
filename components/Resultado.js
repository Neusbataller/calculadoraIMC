import React, { Component } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default class Resultado extends Component{
  render(){
    const {clasificacion,color}=this.props;
    return(
      <View style={styles.contenedorResultado}>
      <Text style={styles.tituloResultado}>Resultado</Text>
      <Text style={[styles.textoClasificacion, {color: color}]}>
      {clasificacion}
      </Text>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  contenedorResultado: {
    marginTop: 20,
    alignItems: 'center',
    padding: 10,
  },
  tituloResultado: {
    fontSize: 18,
    color: 'black',
  },
  textoClasificacion: {
    fontSize: 20,
  },
});