import { useCallback, useState } from "react";

import { confApi } from "@/config/confApi";
import { IJobs } from "@/interface/jobs";

export const useJobs = () => {
    //hook para llamar los trabajos 
    const [occupation, setOccupation] = useState<IJobs | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const getJob = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const { data } = await confApi.get<IJobs>("/remote-jobs");
            setOccupation(data);
        } catch (err: any) {
            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                "Error desconocido al cargar los trabajos";
            setError(errorMessage);
            console.error("Error en getJob:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const resetError = useCallback(() => {
        setError(null);
    }, []);

    return {
        getJob,
        occupation,
        loading,
        error,
        resetError,
    };
};
