import { useCallback, useEffect, useState } from "react";
import { Alert } from "react-native";

import { FavoriteJob, useFavoriteStore } from "@/store/useFavoriteStore";
import { IUseFavoriteJobProps, IUseFavoriteJobReturn } from "@/interface/hooks";

export const useFavoriteJob = ({
    jobId,
    logo,
    titulo,
    name,
    ubicacion,
    category,
    salary,
    fecha,
    description,
    link,
}: IUseFavoriteJobProps): IUseFavoriteJobReturn => {
    const addFavorite = useFavoriteStore((state) => state.addFavorite);
    const removeFavorite = useFavoriteStore((state) => state.removeFavorite);
    const isFavorite = useFavoriteStore((state) => state.isFavorite);
    const [isJobFavorite, setIsJobFavorite] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const checkIfFavorite = useCallback((): void => {
        const favoriteStatus = isFavorite(jobId);
        setIsJobFavorite(favoriteStatus);
    }, [jobId, isFavorite]);

    useEffect(() => {
        checkIfFavorite();
    }, [checkIfFavorite]);

    const addToFavorites = useCallback((): void => {
        const jobData: Omit<FavoriteJob, "addedAt"> = {
            jobId,
            logo,
            titulo,
            name,
            ubicacion,
            category,
            salary,
            fecha,
            description,
            link,
        };

        addFavorite(jobData);
        setIsJobFavorite(true);
        Alert.alert(
            "Agregado a favoritos",
            "Esta vacante ha sido agregada a tus favoritos.",
        );
    }, [
        jobId,
        logo,
        titulo,
        name,
        ubicacion,
        category,
        salary,
        fecha,
        description,
        link,
        addFavorite,
    ]);

    const removeFromFavorites = useCallback((): void => {
        removeFavorite(jobId);
        setIsJobFavorite(false);
        Alert.alert(
            "Removido de favoritos",
            "Esta vacante ha sido removida de tus favoritos.",
        );
    }, [jobId, removeFavorite]);

    const handleToggleFavorite = useCallback((): void => {
        if (isLoading) return;

        setIsLoading(true);
        try {
            if (isJobFavorite) {
                removeFromFavorites();
            } else {
                addToFavorites();
            }
        } catch (error) {
            console.error("Error al alternar favoritos:", error);
            Alert.alert(
                "Error",
                "No se pudo actualizar los favoritos. Por favor, inténtalo de nuevo.",
            );
        } finally {
            setIsLoading(false);
        }
    }, [isJobFavorite, isLoading, removeFromFavorites, addToFavorites]);

    return {
        isJobFavorite,
        isLoading,
        handleToggleFavorite,
        checkIfFavorite,
        addToFavorites,
        removeFromFavorites,
    };
};
