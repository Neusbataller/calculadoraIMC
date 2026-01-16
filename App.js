import { StyleSheet, Text, View, Pressable } from 'react-native';
import React, { Component } from 'react';

import EntradaDatos from './components/EntradaDatos';
import Resultado from './components/Resultado';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      peso: 79,
      altura: 1.74,
      imc: null,
      clasificacion: '',
      color: 'black',
    };
  }

  calcularIMC = () => {
    const { peso, altura } = this.state;

    if (peso > 0 && altura > 0) {
      const valorIMC = (peso / (altura * altura)).toFixed(2);
      let etiqueta = '';
      let colorRes = '';

      if (valorIMC < 18.5) {
        etiqueta = 'Peso insuficiente';
      } else if (valorIMC < 25) {
        etiqueta = 'Normopeso';
      } else if (valorIMC < 27) {
        etiqueta = 'Sobrepeso grado I';
      } else if (valorIMC < 30) {
        etiqueta = 'Sobrepeso grado II (preobesidad)';
      } else if (valorIMC < 35) {
        etiqueta = 'Obesidad tipo I';
      } else if (valorIMC < 40) {
        etiqueta = 'Obesidad tipo II';
      } else if (valorIMC < 50) {
        etiqueta = 'Obesidad tipo III (mórbida)';
      } else{
        etiqueta = 'Obesidad tipo IV (extrema)';  
      }

      if (valorIMC <27){
        colorRes = 'green'; 
      } else if (valorIMC >=27 && valorIMC <40){
        colorRes= 'orange';
      } else {
        colorRes = 'red';
      }

      this.setState({
        imc: valorIMC,
        clasificacion: etiqueta,
        color: colorRes,
      });
    }
  };
  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Calculadora IMC</Text>

        <View style={styles.card}>
        <Text style={styles.subtituloCard}>Datos</Text>

          <EntradaDatos
            nombre="PESO"
            valorInicial="79"
            actualizar={(val) => this.setState({ peso: parseFloat(val) })}/>

            <EntradaDatos
            nombre="ALTURA"
            valorInicial="1.74"
            actualizar={(val) => this.setState({ altura: parseFloat(val) })}/>

          <Pressable style={styles.boton} onPress={this.calcularIMC}>
            <Text style={styles.textBoton}>CalcularIMC</Text>
          </Pressable>
          
          <Resultado
            imc={this.state.imc}
            clasificacion={this.state.clasificacion}
            color={this.state.color}
          />
        </View>

        <View>
          <Text style={styles.footer}>Created for 2n DAM </Text>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '2%',
    paddingTop: 50,
    backgroundColor: 'purple',
    padding: 8,
  },
  title: {
    fontSize: 28,
    color: 'red',
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },
  card: {
    justifyContent: 'flex-start',
    backgroundColor: 'white',
    padding: 20,
    gap: 8,
  },
  subtituloCard:{
    fontSize: 28,
    color: 'red',
    marginBottom: 10,
  },
  footer: {
    justifyContent: 'center',
    color: 'grey',
    fontSize: 16,
    padding: 8,
  },
  boton: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'blue',
    borderRadius: 2,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  textBoton: {
    color: 'blue',
    fontWeight: 'bold',
  },
});
