import React, { Component } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default class EntradaDatos extends Component {
  render(){
    return(
      <View style={styles.PesoAlto}>
      <Text style={styles.TextPesoAlto}>{this.props.nombre}</Text>
      <TextInput
      keyboard="numeric"
      placeholder=" "
      defaultValue={this.props.valorInicial}
      onChangeText={(valor) => this.props.actualizar(valor)}/>
      <View style={styles.linea}/>
      </View>
    );
  }

}

const styles = StyleSheet.create({
  PesoAlto: {
    marginTop: 12,
  },
  TextPesoAlto: {
    color: 'blue',
    fontWeight: 'bold',
    fontSize: 14,
  },
  linea: {
    height: 1,
    backgroundColor: 'grey',
    marginTop: 6,
  },
  
});