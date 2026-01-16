import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Se define el trabajo favorito
export interface FavoriteJob {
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
    addedAt: Date;
}

// Define del store
interface FavoriteStore {
    favorites: FavoriteJob[];
    addFavorite: (job: Omit<FavoriteJob, "addedAt">) => void;
    removeFavorite: (jobId: string | number) => void;
    isFavorite: (jobId: string | number) => boolean;
    clearFavorites: () => void;
    getFavoriteCount: () => number;
}

// Crea el store con persistencia en AsyncStorage
export const useFavoriteStore = create<FavoriteStore>()(
    persist(
        (set, get) => ({
            favorites: [],

            addFavorite: (job) => {
                const newFavorite: FavoriteJob = {
                    ...job,
                    addedAt: new Date(),
                };

                set((state) => {
                    // Evitar duplicados
                    const exists = state.favorites.some(
                        (fav) => String(fav.jobId) === String(job.jobId)
                    );

                    if (exists) {
                        return state;
                    }

                    return {
                        favorites: [...state.favorites, newFavorite],
                    };
                });
            },

            removeFavorite: (jobId) => {
                set((state) => ({
                    favorites: state.favorites.filter(
                        (fav) => String(fav.jobId) !== String(jobId)
                    ),
                }));
            },

            isFavorite: (jobId) => {
                return get().favorites.some(
                    (fav) => String(fav.jobId) === String(jobId)
                );
            },

            clearFavorites: () => {
                set({ favorites: [] });
            },

            getFavoriteCount: () => {
                return get().favorites.length;
            },
        }),
        {
            name: "favorite-jobs-storage",
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
