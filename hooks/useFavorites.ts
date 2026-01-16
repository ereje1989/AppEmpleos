import { useState } from "react";

export const useFavorites = () => {
    //Hook para Favoritos
    const [favorites, setFavorites] = useState<Set<number>>(new Set());

    const toggleFavorite = (jobId: number): void => {
        setFavorites((prev) => {
            const newFavorites = new Set(prev);
            if (newFavorites.has(jobId)) {
                newFavorites.delete(jobId);
            } else {
                newFavorites.add(jobId);
            }
            return newFavorites;
        });
    };

    const isFavorite = (jobId: number): boolean => {
        return favorites.has(jobId);
    };

    return { favorites, toggleFavorite, isFavorite };
};
