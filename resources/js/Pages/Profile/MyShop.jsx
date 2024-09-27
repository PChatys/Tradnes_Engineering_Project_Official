import React, { useEffect, useState } from "react";
import Navbar from "@/Components/Navbar";
import axios from "axios";
import "../../../css/MyShop.css";
import ProductList from "@/Pages/Profile/Partials/MyShopPartials/ProductList";
import MyShopNav from "./Partials/MyShopPartials/MyShopNav";
import Loading from "@/Components/Loading";

export default function MyShop({ auth }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get(`/api/products/list_seller/${auth.user.id}`)
            .then((response) => {
                setProducts(response.data);
                setLoading(false);
            })
            .catch((err) => {
                setError("Failed to fetch products");
                setLoading(false);
            });
    }, [auth.user.id]);

    const handleEdit = (id) => {
        // Implement the edit logic here
        console.log("Edit product with id:", id);
    };

    const handleDelete = (id) => {
        // Implement the delete logic here
        console.log("Delete product with id:", id);
    };

    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <>
            <Navbar user={auth.user} />
            <MyShopNav user={auth.user} />

            {products.length > 0 ? (
                <ProductList
                    products={products}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ) : (
                <p>Nie znaleziono produktów.</p>
            )}
        </>
    );
}
