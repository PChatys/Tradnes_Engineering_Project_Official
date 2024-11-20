import { Link, Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ProductsNav from "@/Components/ProductsNav";
import RecentlyViewed from "@/Components/RecentlyViewed";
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
            <LoadFavoritesToSessionStorage userId={auth.user.id} />
            <Navbar user={auth.user} />
            <ProductsNav onCategoryChange={handleCategoryChange} />
            <div className="index-container">
                <RecentlyViewed auth={auth} />
            </div>
            <Footer />
        </>
    );
}
