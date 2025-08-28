import React, { useEffect} from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import useProducts from "../hooks/useProducts";

// Componente Add para agregar un nuevo product
const Add = ({ navigation, route }) => {
  const { Id, Name, Desc, Price, Stock } = route?.params || {};

  const {
    name,
    setName,
    description,
    setDescription,
    price,
    setPrice,
    stock,
    setStock,
    addProducts,
    updateProducts
  } = useProducts();

  useEffect(() => {
    if (Id) {
      setName(Name);
      setDescription(Desc);
      setPrice(Price);
      setStock(Stock);
    }
  }, [Id]);

  const goToHome = () => {
    navigation.goBack();
  };

  const saveProduct = async () => {
    try {
      const prod = { name, description, price, stock };

      if (Id) {
        await updateProducts(Id);
        Alert.alert("Éxito", "Producto actualizado!.");
      } else {
        await addProducts(prod);
      }
      goToHome();
      Alert.alert("Éxito", "Producto agregado!.");
    } catch (error) {
      console.log("error: " + error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{Id ? "Editar producto" : "Agregar producto"}</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nombre:</Text>
        <TextInput
          style={styles.input}
          onChangeText={(text) => setName(text)}
          value={name}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Descripción:</Text>
        <TextInput
          style={styles.input}
          onChangeText={(text) => setDescription(text)}
          value={description}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Precio:</Text>
        <TextInput
          style={styles.input}
          onChangeText={(text) => {
            const numValue = parseFloat(text);
            if (!isNaN(numValue) || text === "") {
              setPrice(text === "" ? "" : numValue);
            }
          }}
          value={price.toString()}
          keyboardType="numeric"
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Stock:</Text>
        <TextInput
          style={styles.input}
          onChangeText={(text) => {
            const numValue = parseFloat(text);
            if (!isNaN(numValue) || text === "") {
              setStock(text === "" ? "" : numValue);
            }
          }}
          value={stock.toString()}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={saveProduct}>
        <Text style={styles.buttonText}>{Id ? "Editar" : "Agregar"}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={goToHome}>
        <Text style={styles.buttonText}>Regresar</Text>
      </TouchableOpacity>
    </View>
  );
};


export default Add;

// Estilos del componente
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 4,
        paddingLeft: 8,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 2,
        width: '100%'
    },
    imagePicker: {
        backgroundColor: '#0288d1',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
        marginBottom: 20,
        width: '100%',
    },
    imagePickerText: {
        color: 'white',
        fontWeight: 'bold',
    },
    imagePreview: {
        width: 100,
        height: 100,
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#0288d1',
        padding: 10,
        borderRadius: 5,
        marginTop: 20,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        color: '#333',
    },
    inputContainer: {
        width: '100%',
        padding: 16,
        backgroundColor: '#f8f9fa',
        marginBottom: 16,
    },
});