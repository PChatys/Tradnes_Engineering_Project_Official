// Helper function to get a cookie by name
export const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
};

// Function to save product ID to cookies
export const saveProductIdToCookie = (productId) => {
    const cookieName = "viewed_products";
    const maxProducts = 25;

    // Get viewed products from the cookie
    let viewedProducts = JSON.parse(getCookie(cookieName) || "[]");

    // Add new product ID if not already in the list
    if (!viewedProducts.includes(productId)) {
        viewedProducts.push(productId);

        // If more than 25 products, remove the oldest
        if (viewedProducts.length > maxProducts) {
            viewedProducts.shift();
        }

        // Update cookie with new product list
        document.cookie = `${cookieName}=${JSON.stringify(
            viewedProducts
        )}; path=/; max-age=31536000`;
    }
};

// Function to set or update a cookie by name
export const setCookie = (name, value, days = 365) => {
    const maxAge = days * 24 * 60 * 60; // Convert days to seconds
    document.cookie = `${name}=${value}; path=/; max-age=${maxAge}`;
};
