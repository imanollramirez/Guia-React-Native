import { useState, useCallback, useEffect } from "react";

const API = "http://localhost:4000/api/products";

const useProducts = () => {
    const [products, setProducts] = useState([]);

const getProducts = useCallback(async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

      const data = await res.json();

      if (Array.isArray(data)) {
        setProducts(data);
      } else if (Array.isArray(data.products)) {
        setProducts(data.products);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error("Error al obtener los productos:", err);
      setError(err.message);
      setOrders([]);
    }
})

const addProducts = useCallback(async() => {

})

const updateProducts = useCallback(async (id,fields)=> {
     try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

      const updateProd = await res.json();

      setOrders((prevProducts) =>
        prevProducts.map((prod) =>
          prod._id === id ? { ...prod, ...updateProd } : prod
        )
      );
    } catch (err) {
      console.error("Error al actualizar el producto:", err);
      setError(err.message);
    }

})

const deleteProducts = useCallback(async (id) => {

})

}