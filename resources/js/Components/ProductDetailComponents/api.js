export const fetchProductData = async (productId) => {
    const response = await fetch(`/api/products/${productId}`);
    const data = await response.json();
    return data;
};

export const fetchRatingsData = async (productId) => {
    const response = await fetch(
        `/api/rating_products/show_product/${productId}`
    );
    const data = await response.json();
    return data;
};

export const submitRating = async (ratingData) => {
    const response = await fetch("/api/rating_products/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(ratingData),
    });

    if (response.ok) {
        return await response.json();
    } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Błąd dodawania opini.");
    }
};
