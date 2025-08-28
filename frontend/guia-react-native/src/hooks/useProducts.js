import { useState, useCallback, useEffect } from "react";
import { Alert } from "react-native";

const API = "http://10.10.0.238:4000/api/products";

const useProducts = () => {
  const [product, setProduct] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  const getProducts = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

      const data = await res.json();
      setProduct(data);
    } catch (err) {
      console.error("Error al obtener los productos:", err);

      setProduct([]);
    }
  };

  const addProducts = async (prod) => {
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prod),
      });

      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

      await res.json();

      await getProducts();
      
    } catch (err) {
      console.error("Error al agregar el producto:", err);
    }
  };

  const updateProducts = async (id) => {
    try {
      const fields = {
        name,
        description,
        price,
        stock,
      };

      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

      await res.json();

      await getProducts();
    } catch (err) {
      console.error("Error al actualizar el producto:", err);
    }
  };

  const deleteProducts = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

      await res.json();
      Alert.alert("Éxito","Producto eliminado!")

      await getProducts();
    } catch (error) {}
  };

  return {
    product,
    setProduct,
    name,
    setName,
    description,
    setDescription,
    price,
    setPrice,
    stock,
    setStock,
    getProducts,
    addProducts,
    updateProducts,
    deleteProducts,
  };
};

export default useProducts;
