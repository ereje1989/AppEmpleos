export interface IUseFavoriteJobProps {
    jobId: string | number;
    logo?: string;
    titulo: string;
    name: string;
    ubicacion: string;
    category: string;
    salary: string;
    fecha: Date | string;
    description: string;
    link: string;
}

export interface IUseFavoriteJobReturn {
    isJobFavorite: boolean;
    isLoading: boolean;
    handleToggleFavorite: () => void;
    checkIfFavorite: () => void;
    addToFavorites: () => void;
    removeFromFavorites: () => void;
}
