import { IJobs, Job } from "@/interface/jobs";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
    job: {
        jobId: string | number;
        logo?: string;
        titulo: string;
        name: string;
        ubicacion: string;
        category: string;
        salary: string;
        fecha: Date;
        description: string;
        link: string;
    };
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export interface IRenderContent {
    loading: boolean;
    error: string | null;
    getJob: () => void;
    filteredJobs?: Job[];
    searchQuery: string;
    selectedCategory: string;
    selectedJobType: string;
    formatJobType: (value: string) => string;
    clearAllFilters: () => void;
}

export interface JobItemProps {
    item: Job;
    navigation: NavigationProp;
    formatJobType: (value: string) => string;
    formatDate: (dateString: Date) => string;
}

export interface IFilterModal {
    showFilterModal: boolean;
    setShowFilterModal: (value: boolean) => void;
    tempSelectedCategory: string;
    tempSelectedJobType: string;
    occupation: IJobs | undefined;
    setTempSelectedCategory: (value: string) => void;
    setTempSelectedJobType: (value: string) => void;
    formatJobType: (value: string) => string;
    setSelectedCategory: (value: string) => void;
    setSelectedJobType: (value: string) => void;
}

