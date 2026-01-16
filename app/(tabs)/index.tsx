import { useEffect, useState } from "react";
import {
    Text,
    TouchableOpacity,
    View,
    TextInput
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useJobs } from "@/hooks/useJobs";
import { Job } from "@/interface/jobs";
import { FilterModal, RenderContent } from "@/components/ui";
import { stylesHome } from "./styles.home";

export default function HomeScreen() {
    const { getJob, occupation, loading, error } = useJobs();
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [selectedJobType, setSelectedJobType] = useState<string>("");
    const [showFilterModal, setShowFilterModal] = useState<boolean>(false);

    const [tempSelectedCategory, setTempSelectedCategory] = useState<string>("");
    const [tempSelectedJobType, setTempSelectedJobType] = useState<string>("");

    useEffect(() => {
        getJob();
    }, [getJob]);

    const handleOpenFilterModal = ():void => {
        setTempSelectedCategory(selectedCategory);
        setTempSelectedJobType(selectedJobType);
        setShowFilterModal(true);
    };

    const formatJobType = (jobType: string): string => {
        const typeMap: Record<string, string> = {
            full_time: "Tiempo Completo",
            "Full Time": "Tiempo Completo",
            part_time: "Medio Tiempo",
            "Part Time": "Medio Tiempo",
            contract: "Contrato",
            Contract: "Contrato",
            internship: "Pasantía",
            Internship: "Pasantía",
            freelance: "Freelance",
            Freelance: "Freelance",
            remote: "Remoto",
            Remote: "Remoto",
            hybrid: "Híbrido",
            Hybrid: "Híbrido",
            onsite: "Presencial",
            Onsite: "Presencial",
        };

        return typeMap[jobType] || jobType;
    };

    useEffect(() => {
        if (occupation?.jobs) {
            let filtered = [...occupation.jobs];

            if (searchQuery.trim() !== "") {
                filtered = filtered.filter((job) => {
                    const titleMatch = job.title
                        ?.toLowerCase()
                        .includes(searchQuery.toLowerCase());
                    const companyMatch = job.company_name
                        ?.toLowerCase()
                        .includes(searchQuery.toLowerCase());
                    return titleMatch || companyMatch;
                });
            }

            if (selectedCategory.trim() !== "") {
                filtered = filtered.filter(
                    (job) =>
                        job.category?.toLowerCase() === selectedCategory.toLowerCase(),
                );
            }

            if (selectedJobType.trim() !== "") {
                filtered = filtered.filter(
                    (job) =>
                        job.job_type?.toLowerCase() === selectedJobType.toLowerCase(),
                );
            }

            setFilteredJobs(filtered);
        }
    }, [searchQuery, selectedCategory, selectedJobType, occupation?.jobs]);

    const clearAllFilters = ():void => {
        setSearchQuery("");
        setSelectedCategory("");
        setSelectedJobType("");
    };

    const countActiveFilters = (): number => {
        let count = 0;
        if (searchQuery.length > 0) count++;
        if (selectedCategory.length > 0) count++;
        if (selectedJobType.length > 0) count++;
        return count;
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={stylesHome.container}>
                <View style={stylesHome.header}>
                    <View style={stylesHome.headerLeft}>
                        <Text style={stylesHome.headerTitle}>Ofertas de Trabajo</Text>
                        {!loading && occupation?.jobs && (
                            <Text style={stylesHome.headerSubtitle}>
                                {filteredJobs.length} oferta
                                {filteredJobs.length !== 1 ? "s" : ""} disponible
                                {filteredJobs.length !== 1 ? "s" : ""}
                            </Text>
                        )}
                    </View>
                    <View style={stylesHome.headerActions}>
                        {countActiveFilters() > 0 && (
                            <View style={stylesHome.filterBadge}>
                                <Text style={stylesHome.filterBadgeText}>
                                    {countActiveFilters()}
                                </Text>
                            </View>
                        )}
                        <TouchableOpacity
                            style={stylesHome.filterButton}
                            onPress={handleOpenFilterModal}
                        >
                            <Ionicons name="filter" size={24} color="#4A6FA5" />
                        </TouchableOpacity>
                    </View>
                </View>

                
                {!loading && (
                    <View style={stylesHome.searchContainer}>
                        <View style={stylesHome.searchInputContainer}>
                            <Ionicons
                                name="search"
                                size={20}
                                color="#666"
                                style={stylesHome.searchIcon}
                            />
                            <TextInput
                                style={stylesHome.searchInput}
                                placeholder="Buscar por título o empresa..."
                                placeholderTextColor="#999"
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                clearButtonMode="while-editing"
                                editable={!loading}
                            />
                            {(searchQuery.length > 0 ||
                                selectedCategory.length > 0 ||
                                selectedJobType.length > 0) && (
                                    <TouchableOpacity
                                        onPress={clearAllFilters}
                                        style={stylesHome.clearButton}
                                        disabled={loading}
                                    >
                                        <Ionicons name="close-circle" size={20} color="#999" />
                                    </TouchableOpacity>
                                )}
                        </View>

                        {(searchQuery.length > 0 ||
                            selectedCategory.length > 0 ||
                            selectedJobType.length > 0) && (
                                <View style={stylesHome.activeFiltersContainer}>
                                    <View style={stylesHome.filterChipsRow}>
                                        {searchQuery.length > 0 && (
                                            <View style={stylesHome.filterChip}>
                                                <Ionicons name="search" size={12} color="#4A6FA5" />
                                                <Text style={stylesHome.filterChipText} numberOfLines={1}>
                                                    &quot;{searchQuery}&quot;
                                                </Text>
                                                <TouchableOpacity
                                                    onPress={() => setSearchQuery("")}
                                                    style={stylesHome.filterChipClose}
                                                >
                                                    <Ionicons name="close" size={14} color="#666" />
                                                </TouchableOpacity>
                                            </View>
                                        )}
                                        {selectedCategory.length > 0 && (
                                            <View style={stylesHome.filterChip}>
                                                <Ionicons name="folder" size={12} color="#4A6FA5" />
                                                <Text style={stylesHome.filterChipText} numberOfLines={1}>
                                                    {selectedCategory}
                                                </Text>
                                                <TouchableOpacity
                                                    onPress={() => setSelectedCategory("")}
                                                    style={stylesHome.filterChipClose}
                                                >
                                                    <Ionicons name="close" size={14} color="#666" />
                                                </TouchableOpacity>
                                            </View>
                                        )}
                                        {selectedJobType.length > 0 && (
                                            <View style={stylesHome.filterChip}>
                                                <Ionicons name="time" size={12} color="#4A6FA5" />
                                                <Text style={stylesHome.filterChipText} numberOfLines={1}>
                                                    {formatJobType(selectedJobType)}
                                                </Text>
                                                <TouchableOpacity
                                                    onPress={() => setSelectedJobType("")}
                                                    style={stylesHome.filterChipClose}
                                                >
                                                    <Ionicons name="close" size={14} color="#666" />
                                                </TouchableOpacity>
                                            </View>
                                        )}
                                    </View>
                                    <Text style={stylesHome.searchResultsText}>
                                        {filteredJobs.length} resultado
                                        {filteredJobs.length !== 1 ? "s" : ""} encontrado
                                        {filteredJobs.length !== 1 ? "s" : ""}
                                    </Text>
                                </View>
                            )}
                    </View>
                )}

                <RenderContent
                    loading={loading}
                    error={error}
                    getJob={getJob}
                    filteredJobs={filteredJobs}
                    searchQuery={searchQuery}
                    selectedCategory={selectedCategory}
                    selectedJobType={selectedJobType}
                    formatJobType={formatJobType}
                    clearAllFilters={clearAllFilters}
                />

                <FilterModal
                    showFilterModal={showFilterModal}
                    setShowFilterModal={setShowFilterModal}
                    tempSelectedCategory={tempSelectedCategory}
                    tempSelectedJobType={tempSelectedJobType}
                    occupation={occupation || undefined}
                    setTempSelectedCategory={setTempSelectedCategory}
                    setTempSelectedJobType={setTempSelectedJobType}
                    formatJobType={formatJobType}
                    setSelectedCategory={setSelectedCategory}
                    setSelectedJobType={setSelectedJobType}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
