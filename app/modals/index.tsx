import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet,ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker'; //  Import correcto del Picker
import propinasData from '../../assets/propinas.json';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function TipCalculator() {
  const [Factura, setBill] = useState('');

  const [Propinapersonalizada, setCustomTip] = useState('');
  const [persona, setPeople] = useState('2');
  const [paisSeleccionado, setPaisSeleccionado] = useState('');
  const [paisInfo, setPaisInfo] = useState<any>(null);

  //const [Factura, setFactura] = useState('');
  const [PorcentajePropina, setTipPercent] = useState(0.15);
  const [historial, setHistorial] = useState<
    { id: number; costo: string; propina: string; total: string }[]
  >([]);


  // Calculos normales
  const facturaMonto = parseFloat(Factura) || 0;
  const propinaCantidad = Propinapersonalizada
    ? parseFloat(Propinapersonalizada) / 100
    : PorcentajePropina;
  const numeropersona = parseInt(persona) > 0 ? parseInt(persona) : 1;
  const total = facturaMonto * propinaCantidad;
  const totaldinero = facturaMonto + total;
  const totalporpersona = totaldinero / numeropersona;
  const propina = facturaMonto * PorcentajePropina;


  // Cuando cambia el país, actualiza la info
  const handlePaisChange = (itemValue: string) => {
    setPaisSeleccionado(itemValue);
    const info = propinasData.propina_por_pais.find((p) => p.pais === itemValue);
    setPaisInfo(info || null);
  };

  // Guardar datos en el arreglo
  const guardarDatos = () => {
    if (!Factura || facturaMonto <= 0) return;

    const nuevoRegistro = {
      id: historial.length + 1,
      costo: facturaMonto.toFixed(2),
      propina: propina.toFixed(2),
      total: total.toFixed(2),
    };

    //Agrega el nuevo registro al arreglo
    setHistorial([...historial, nuevoRegistro]);

    // Limpia el campo
    setBill('');
  };


  return (
    <ScrollView style={styles.container}>
    
      <Text style={styles.title}> Calculadora de propinas</Text>

      {/* Seleccionar  PAÍS */}
      <Text style={styles.label}>Selecciona tu país</Text>
      <Picker
        selectedValue={paisSeleccionado}
        onValueChange={handlePaisChange}
        style={styles.input}
      >
        <Picker.Item label="Selecciona un País " value="" />
        {propinasData.propina_por_pais.map((item) => (
          <Picker.Item key={item.pais} label={item.pais} value={item.pais} />
        ))}
      </Picker>

      {paisInfo && (
        <View style={styles.recomendacion}>
          <Text style={styles.resultText}>
            Propina sugerida: {paisInfo.minimo}% - {paisInfo.maximo}%
          </Text>
          <Text style={{ color: '#4b0082' }}>{paisInfo.comentario}</Text>
        </View>
      )}

      {/* CALCULADORA */}
      <Text style={styles.label}>Ingresa la cantidad</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="0"
        value={Factura}
        onChangeText={setBill}
      />

      <Text style={styles.label}>Elige tu porcentaje</Text>
      {/* BOTONES DE PORCENTAJE */}
      <View style={styles.tipButtons}>
        {[0.1, 0.15, 0.2].map((percent) => (
          <TouchableOpacity
            key={percent}
            onPress={() => setTipPercent(percent)}
            style={[
              styles.tipButton,
              PorcentajePropina === percent ? styles.tipButtonSelected : null,
            ]}
          >
            <Text style={styles.tipButtonText}>{percent * 100}%</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Dividir el total</Text>
      <View style={styles.splitContainer}>
        <TouchableOpacity
          style={styles.splitButton}
          onPress={() =>
            setPeople((prev) =>
              parseInt(prev) > 1 ? (parseInt(prev) - 1).toString() : '1'
            )
          }
        >
          <Text style={styles.splitButtonText}>-</Text>
        </TouchableOpacity>
        <TextInput
          style={[styles.input, { width: 50, textAlign: 'center' }]}
          keyboardType="numeric"
          value={persona}
          onChangeText={(text) => {
            if (/^\d*$/.test(text)) {
              setPeople(text === '' ? '1' : text);
            }
          }}
        />
        <TouchableOpacity
          style={styles.splitButton}
          onPress={() =>
            setPeople((prev) => (parseInt(prev) + 1).toString())
          }
        >
          <Text style={styles.splitButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.results}>
        <Text style={styles.resultText}>Total Propina: ${total.toFixed(2)}</Text>
        <Text style={styles.resultText}>Total Dinero: ${totaldinero.toFixed(2)}</Text>
        <Text style={styles.resultText}>Total por persona: ${totalporpersona.toFixed(2)}</Text>
      </View>


      {/* BOTÓN GUARDAR */}
      <TouchableOpacity style={styles.saveButton} onPress={guardarDatos}>
        <Text style={styles.saveButtonText}>Guardar</Text>
      </TouchableOpacity>

      {/* HISTORIAL */}
      <Text style={styles.label}>Historial de registros</Text>
      {historial.length === 0 ? (
        <Text style={{ color: '#555' }}>Aún no hay registros guardados.</Text>
      ) : (
        historial.map((item) => (
          <View key={item.id} style={styles.histItem}>
            <Text style={styles.resultText}>
              Costo: ${item.costo} | Propina: ${item.propina} | 
              Total:  {(parseFloat(item.costo) + parseFloat(item.propina)).toFixed(2)}
            </Text>
          </View>
        ))
      )}

  
    </ScrollView>
    
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50,
    backgroundColor: '#f5f5f5ff',
    flex: 5,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'hsla(0, 98%, 37%, 1.00)',
    textAlign: 'center',
  },
  label: {
    fontSize: 18,
    marginTop: 15,
    marginBottom: 5,
    color: '#000000ff',
  },
  input: {
    backgroundColor: 'white',
    padding: 10,
    fontSize: 18,
    borderRadius: 5,
    borderColor: '#000000ff',
    borderWidth: 1,
  },
  tipButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipButton: {
    backgroundColor: '#faf75aff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginRight: 10,
  },
  tipButtonSelected: {
    backgroundColor: 'hsla(0, 98%, 37%, 1.00)',
  },
  tipButtonText: {
    color: 'black',
    fontWeight: 'bold',
  },
  splitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  splitButton: {
    backgroundColor: 'hsla(0, 98%, 37%, 1.00)',
    padding: 10,
    borderRadius: 40,
  },
  splitButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  results: {
    marginTop: 10,
    backgroundColor: '#faf75aff',
    padding: 10,
    borderRadius: 10,
  },
  resultText: {
    fontSize: 15,
    marginBottom: 5,
    color: '#0d0013ff',
  },
  recomendacion: {
    marginVertical: 20,
    backgroundColor: '#faf75aff',
    padding: 15,
    borderRadius: 10,
  },
  saveButton: {
    backgroundColor: '#bb0000ff',
    marginTop: 15,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  histItem: {
    backgroundColor: '#faf75aff',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
    
  },
});