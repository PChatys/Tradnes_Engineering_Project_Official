import { Link, Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ProductsNav from "@/Components/ProductsNav";
import RecentlyViewed from "@/Components/RecentlyViewed";
import "../../css/Index.css";

export default function Index({ auth }) {
    const handleCategoryChange = (categoryId, categoryName) => {
        if (categoryId && categoryName) {
            window.location.href = `/produkty/${categoryId}/${categoryName}`;
        } else {
            window.location.href = `/produkty`;
        }
    };
    return (
        <>
            <Navbar user={auth.user} />
            <ProductsNav onCategoryChange={handleCategoryChange} />
            <div className="index-container">
                <RecentlyViewed auth={auth} />
            </div>
            <Footer />
        </>
    );
}
