import { useMemo, useState } from "react";
import {
    FlatList,
    Modal, Text,
    TouchableOpacity,
    View
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { stylesModal } from "./style.Modal";
import { IFilterModal } from "@/interface/components/ui";



export const FilterModal = ({
    showFilterModal,
    setShowFilterModal,
    tempSelectedCategory,
    tempSelectedJobType,
    occupation,
    setTempSelectedCategory,
    setTempSelectedJobType,
    formatJobType,
    setSelectedCategory,
    setSelectedJobType,
}: IFilterModal) => {
    const [activeFilterTab, setActiveFilterTab] = useState<
        "category" | "jobType"
    >("category");
    const handleCancelFilters = (): void => {
        setShowFilterModal(false);
    };
    const countTempFiltersSelected = (): number => {
        let count = 0;
        if (tempSelectedCategory.length > 0) count++;
        if (tempSelectedJobType.length > 0) count++;
        return count;
    };

    const categories = useMemo((): string[] => {
        if (!occupation?.jobs) return [];

        const categorySet = new Set<string>();
        occupation.jobs.forEach((job) => {
            if (job.category) {
                categorySet.add(job.category);
            }
        });

        return Array.from(categorySet).sort();
    }, [occupation?.jobs]);


    const jobTypes = useMemo((): string[] => {
        if (!occupation?.jobs) return [];

        const jobTypeSet = new Set<string>();
        occupation.jobs.forEach((job) => {
            if (job.job_type) {
                jobTypeSet.add(job.job_type);
            }
        });

        const sortedTypes = Array.from(jobTypeSet);
        const preferredOrder: string[] = [
            "Full Time",
            "full_time",
            "Part Time",
            "part_time",
            "Contract",
            "contract",
            "Internship",
            "internship",
            "Freelance",
            "freelance",
        ];

        return sortedTypes.sort((a, b) => {
            const indexA = preferredOrder.indexOf(a);
            const indexB = preferredOrder.indexOf(b);
            if (indexA === -1 && indexB === -1) return a.localeCompare(b);
            if (indexA === -1) return 1;
            if (indexB === -1) return -1;
            return indexA - indexB;
        });
    }, [occupation?.jobs]);

    const clearTempFilters = (): void => {
        setTempSelectedCategory("");
        setTempSelectedJobType("");
    };

    // Aplicar los filtros temporales cuando se cierra el modal
    const handleApplyFilters = (): void => {
        setSelectedCategory(tempSelectedCategory);
        setSelectedJobType(tempSelectedJobType);
        setShowFilterModal(false);
    };

    return (
        <Modal
            visible={showFilterModal}
            transparent={true}
            animationType="slide"
            onRequestClose={handleCancelFilters}
        >
            <View style={stylesModal.modalOverlay}>
                <View style={stylesModal.modalContent}>
                    <View style={stylesModal.modalHeader}>
                        <View style={stylesModal.modalTitleContainer}>
                            <Text style={stylesModal.modalTitle}>Filtros</Text>
                            {countTempFiltersSelected() > 0 && (
                                <View style={stylesModal.modalFilterBadge}>
                                    <Text style={stylesModal.modalFilterBadgeText}>
                                        {countTempFiltersSelected()}
                                    </Text>
                                </View>
                            )}
                        </View>
                        <TouchableOpacity
                            onPress={handleCancelFilters}
                            style={stylesModal.closeButton}
                        >
                            <Ionicons name="close" size={24} color="#666" />
                        </TouchableOpacity>
                    </View>

                    <View style={stylesModal.filterTabs}>
                        <TouchableOpacity
                            style={[
                                stylesModal.filterTab,
                                activeFilterTab === "category" && stylesModal.filterTabActive,
                            ]}
                            onPress={() => setActiveFilterTab("category")}
                        >
                            <Text
                                style={[
                                    stylesModal.filterTabText,
                                    activeFilterTab === "category" && stylesModal.filterTabTextActive,
                                ]}
                            >
                                Categoría
                            </Text>
                            {tempSelectedCategory.length > 0 && (
                                <View style={stylesModal.tabIndicator} />
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                stylesModal.filterTab,
                                activeFilterTab === "jobType" && stylesModal.filterTabActive,
                            ]}
                            onPress={() => setActiveFilterTab("jobType")}
                        >
                            <Text
                                style={[
                                    stylesModal.filterTabText,
                                    activeFilterTab === "jobType" && stylesModal.filterTabTextActive,
                                ]}
                            >
                                Tipo de Trabajo
                            </Text>
                            {tempSelectedJobType.length > 0 && (
                                <View style={stylesModal.tabIndicator} />
                            )}
                        </TouchableOpacity>
                    </View>

                    {activeFilterTab === "category" ? (
                        <FlatList
                            data={["", ...categories]}
                            keyExtractor={(item) => item}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={stylesModal.filterList}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        stylesModal.filterItem,
                                        tempSelectedCategory === item && stylesModal.filterItemSelected,
                                    ]}
                                    onPress={() => {
                                        setTempSelectedCategory(item);
                                    }}
                                >
                                    <Text
                                        style={[
                                            stylesModal.filterItemText,
                                            tempSelectedCategory === item &&
                                            stylesModal.filterItemTextSelected,
                                        ]}
                                    >
                                        {item === "" ? "Todas las categorías" : item}
                                    </Text>
                                    {tempSelectedCategory === item && (
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={20}
                                            color="#4A6FA5"
                                        />
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                    ) : (
                        <FlatList
                            data={["", ...jobTypes]}
                            keyExtractor={(item) => item}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={stylesModal.filterList}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[
                                        stylesModal.filterItem,
                                        tempSelectedJobType === item && stylesModal.filterItemSelected,
                                    ]}
                                    onPress={() => {
                                        setTempSelectedJobType(item);
                                    }}
                                >
                                    <View style={stylesModal.filterItemContent}>
                                        <Text
                                            style={[
                                                stylesModal.filterItemText,
                                                tempSelectedJobType === item &&
                                                stylesModal.filterItemTextSelected,
                                            ]}
                                        >
                                            {item === "" ? "Todos los tipos" : formatJobType(item)}
                                        </Text>
                                        {item !== "" && (
                                            <Text style={stylesModal.filterItemSubtext}>{item}</Text>
                                        )}
                                    </View>
                                    {tempSelectedJobType === item && (
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={20}
                                            color="#4A6FA5"
                                        />
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                    )}

                    <View style={stylesModal.modalActions}>
                        <TouchableOpacity
                            style={stylesModal.clearFiltersButton}
                            onPress={clearTempFilters}
                        >
                            <Ionicons name="refresh" size={18} color="#666" />
                            <Text style={stylesModal.clearFiltersText}>Limpiar</Text>
                        </TouchableOpacity>
                        <View style={stylesModal.actionButtonsContainer}>
                            <TouchableOpacity
                                style={stylesModal.cancelButton}
                                onPress={handleCancelFilters}
                            >
                                <Text style={stylesModal.cancelButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[
                                    stylesModal.applyFiltersButton,
                                    countTempFiltersSelected() === 0 &&
                                    stylesModal.applyFiltersButtonDisabled,
                                ]}
                                onPress={handleApplyFilters}
                                disabled={countTempFiltersSelected() === 0}
                            >
                                <Text style={stylesModal.applyFiltersText}>Aplicar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

