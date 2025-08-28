// Importación de bibliotecas y componentes necesarios
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import CardProducts from '../components/CardProducts';
import useProducts from '../hooks/useProducts';

const Home = ({ navigation }) => {
    // Definición del estado local para almacenar los productos
    const {product,getProducts} = useProducts();

    // Función para navegar a la pantalla 'Add'
    const goToAdd = () => { 
        navigation.navigate('Add');
    }

    // Refresca datos cada vez que la pantalla recibe el foco
    useFocusEffect(
      useCallback(() => {
        getProducts();
      }, [getProducts])
    );

    // Función que renderiza cada item de la lista
    const renderItem = ({ item }) => (
        <CardProducts
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            stock={item.stock}
        />
    );
    
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Productos Disponibles</Text>

            {/* Muestra la lista de productos si hay elementos, de lo contrario muestra un mensaje */}
            { 
                 product.length !== 0 ?
                <FlatList
                    data={product}
                    renderItem={renderItem}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={styles.list}
                />
                : 
                <Text style={styles.Subtitle}>No hay productos disponibles</Text>
            }

            <TouchableOpacity
                style={styles.Button}
                onPress={goToAdd}>
                <Text style={styles.ButtonText}>Agregar Producto</Text>
            </TouchableOpacity>
        </View>
    );
};


// Exporta el componente Home como predeterminado
export default Home;

// Estilos para el componente Home
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FEFEFE',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    Subtitle: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
        color:'#ff9800'
    },
    Button: {
        backgroundColor: '#0288d1',
        padding: 10,
        borderRadius: 5,
        marginTop: 20,
        marginHorizontal: 50,
        paddingVertical: 20,
    },
    ButtonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    list: {
        flexGrow: 1,
    },
});