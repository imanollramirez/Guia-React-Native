import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import useFetchProducts from "../hooks/useProducts";

import {useNavigation} from '@react-navigation/native';

// Componente funcional que representa una tarjeta de producto
const CardProducts = ({ id, name, description, price, stock }) => {
  const navigation = useNavigation();
    const {deleteProducts} = useFetchProducts();
  return (
  <View style={styles.card}>
    <Text style={styles.name}>{name}</Text>
    <Text style={styles.text}>{description}</Text>
    <Text style={[styles.text, styles.price]}>${price}</Text>
    <Text style={[styles.text, styles.stock]}>Stock: {stock}</Text>
    
    <View style={styles.buttonContainer}>
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => deleteProducts(id)}
      >
        <Text style={styles.deleteButtonText}>Eliminar</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.updateButton, styles.editButton]}
        onPress={() => navigation.navigate('Add', {Id: id,Name: name, Desc: description, Price: price, Stock: stock})}
      >
        <Text style={styles.updateButtonText}>Editar</Text>
      </TouchableOpacity>
    </View>
  </View>
);
};

// Estilos del componente
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 15,
    margin: 10,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
  price: {
    fontWeight: "bold",
  },
  stock: {
    fontWeight: "bold",
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    padding: 10,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  updateButton: {
    padding: 10,
    borderRadius: 5,
  },
  updateButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  editButton: {
    backgroundColor: "#4caf50",
  },
  regresarButton: {
    backgroundColor: "#ff9800",
  },
});

export default CardProducts;
