import { Link, Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ProductsNav from "@/Components/ProductsNav";
import RecentlyViewed from "@/Components/RecentlyViewed";
import RandomGroupCategoryProducts from "@/Components/RandomGroupCategoryProducts";
import LoadFavoritesToSessionStorage from "@/Components/LoadFavoritesToSessionStorage";
import "../../css/Index.css";

export default function Index({ auth }) {
    const handleCategoryChange = (categoryType, categoryId, categoryName) => {
        if (categoryId && categoryName) {
            sessionStorage.setItem(
                "selectedCategory",
                JSON.stringify({ categoryType, categoryId, categoryName })
            );
            window.location.href = `/produkty/${categoryName}`;
        } else {
            window.location.href = `/produkty`;
        }
    };
    return (
        <>
            {auth.user ? (
                <LoadFavoritesToSessionStorage userId={auth.user.id} />
            ) : (
                <LoadFavoritesToSessionStorage userId={null} />
            )}

            <Navbar user={auth.user} />
            <ProductsNav onCategoryChange={handleCategoryChange} />
            <div className="index-container">
                <RandomGroupCategoryProducts auth={auth} />
                <RecentlyViewed auth={auth} />
                <RandomGroupCategoryProducts auth={auth} />
            </div>
            <Footer />
        </>
    );
}
