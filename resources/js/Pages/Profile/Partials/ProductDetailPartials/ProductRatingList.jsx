import React, { useEffect, useState } from "react";
import axios from "axios";
import Loading from "@/Components/Loading";
import { Pagination, Stack } from "@mui/material";

const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        let starColor = "#e0e0e0";

        if (i <= rating) {
            switch (rating) {
                case 1:
                    starColor = "#ff0000";
                    break;
                case 2:
                    starColor = "#ff7f00";
                    break;
                case 3:
                    starColor = "#ffbb00";
                    break;
                case 4:
                    starColor = "#ffff00";
                    break;
                case 5:
                    starColor = "#ffff00";
                    break;
                default:
                    break;
            }
        }

        stars.push(
            <span
                key={i}
                className="star"
                style={{ color: starColor, fontSize: "20px" }}
            >
                ★
            </span>
        );
    }
    return <div className="star-rating">{stars}</div>;
};

export default function ProductRatingList({
    productId,
    currentPage,
    setCurrentPage,
}) {
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
    });
    const [error, setError] = useState(null);

    const fetchRatings = async (page = 1) => {
        setLoading(true);
        try {
            const response = await axios.get(
                `/api/rating_products/show_product/${productId}?page=${page}`
            );

            const sortedRatings = response.data.data.sort(
                (a, b) => new Date(b.created_at) - new Date(a.created_at)
            );
            setRatings(sortedRatings);
            setPagination({
                current_page: response.data.current_page,
                last_page: response.data.last_page,
                total: response.data.total,
            });
        } catch (error) {
            console.error("Error fetching ratings:", error);
            setError("Nie udało się pobrać opinii.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRatings(currentPage);
    }, [productId, currentPage]);

    const handlePageChange = (event, value) => {
        setCurrentPage(value);
    };

    if (loading) {
        return <Loading />;
    }

    return (
        <div className="ratings-list">
            {Array.isArray(ratings) && ratings.length > 0 ? (
                ratings.map((rating) => (
                    <div key={rating.rating_id} className="rating-item">
                        <div className="rating-header">
                            <p className="rating-meta">
                                <strong>Dodane przez:</strong>{" "}
                                {rating.user?.name || "Anonimowy"} |{" "}
                                {new Date(
                                    rating.created_at
                                ).toLocaleDateString()}{" "}
                            </p>
                            <div className="star-rating-display">
                                {renderStars(rating.rating)}
                            </div>
                        </div>
                        <p className="rating-content">{rating.content}</p>
                    </div>
                ))
            ) : (
                <p className="no-ratings-message">Brak opinii o produkcie.</p>
            )}

            {pagination.total > 0 && (
                <div className="pagination-container">
                    <Stack spacing={2} className="pagination">
                        <Pagination
                            count={pagination.last_page}
                            page={currentPage}
                            onChange={handlePageChange}
                            shape="rounded"
                            variant="outlined"
                            sx={{
                                "& .MuiPaginationItem-root": {
                                    backgroundColor: "rgb(238, 238, 238)",
                                    color: "black",
                                },
                                "& .MuiPaginationItem-root.Mui-selected": {
                                    backgroundColor: "rgb(88, 88, 88)",
                                    color: "black",
                                },
                                "& .MuiPaginationItem-root:hover": {
                                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                                },
                            }}
                        />
                    </Stack>
                </div>
            )}
            {error && <p className="error">{error}</p>}
        </div>
    );
}
