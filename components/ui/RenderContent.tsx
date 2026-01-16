import { useCallback, useState } from "react";
import {
    FlatList,
    RefreshControl,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { Error } from "./Error";
import { Loading } from "./Loading";
import { IRenderContent, NavigationProp } from "@/interface/components/ui";
import { JobItem } from "./components/JobItem";
import { stylesRender } from "./style.RenderContent";

export const RenderContent = ({
    loading,
    error,
    getJob,
    filteredJobs,
    searchQuery,
    selectedCategory,
    selectedJobType,
    formatJobType,
    clearAllFilters,
}: IRenderContent) => {
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const navigation = useNavigation<NavigationProp>();

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        try {
            await getJob();
        } catch (err) {
            console.error("Error refreshing jobs:", err);
        } finally {
            setRefreshing(false);
        }
    }, [getJob]);

    if (loading && !refreshing) {
        return <Loading />;
    }

    if (error) {
        return <Error getJob={getJob} />;
    }

    const formatDate = (dateString: Date) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <FlatList
            data={filteredJobs || []}
            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={stylesRender.listContent}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    colors={["#4A6FA5"]}
                    tintColor="#4A6FA5"
                />
            }
            ListHeaderComponent={
                (searchQuery.length > 0 ||
                    selectedCategory.length > 0 ||
                    selectedJobType.length > 0) &&
                    (filteredJobs || []).length > 0 ? (
                    <View style={stylesRender.resultsHeader}>
                        {searchQuery.length > 0 && (
                            <Text style={stylesRender.searchHeader}>
                                Resultados para: &quot;{searchQuery}&quot;
                            </Text>
                        )}
                        {(selectedCategory.length > 0 || selectedJobType.length > 0) && (
                            <Text style={stylesRender.filtersHeader}>
                                Filtros aplicados:
                                {selectedCategory.length > 0 ? ` ${selectedCategory}` : ""}
                                {selectedCategory.length > 0 && selectedJobType.length > 0
                                    ? " •"
                                    : ""}
                                {selectedJobType.length > 0
                                    ? ` ${formatJobType(selectedJobType)}`
                                    : ""}
                            </Text>
                        )}
                    </View>
                ) : null
            }
            renderItem={({ item }) => (
                <JobItem
                    item={item}
                    navigation={navigation}
                    formatJobType={formatJobType}
                    formatDate={formatDate}
                />
            )}
            ListEmptyComponent={
                <View style={stylesRender.emptyContainer}>
                    {searchQuery.length > 0 ||
                        selectedCategory.length > 0 ||
                        selectedJobType.length > 0 ? (
                        <>
                            <Ionicons name="search-outline" size={80} color="#E0E0E0" />
                            <Text style={stylesRender.emptyTitle}>
                                No se encontraron resultados
                            </Text>
                            <Text style={stylesRender.emptySubtitle}>
                                {(() => {
                                    const filters = [];
                                    if (searchQuery.length > 0) filters.push(`"${searchQuery}"`);
                                    if (selectedCategory.length > 0)
                                        filters.push(`categoría "${selectedCategory}"`);
                                    if (selectedJobType.length > 0)
                                        filters.push(`tipo "${formatJobType(selectedJobType)}"`);

                                    if (filters.length === 1) {
                                        return `No hay ofertas que coincidan con ${filters[0]}`;
                                    } else if (filters.length === 2) {
                                        return `No hay ofertas que coincidan con ${filters[0]} y ${filters[1]}`;
                                    } else if (filters.length === 3) {
                                        return `No hay ofertas que coincidan con ${filters[0]}, ${filters[1]} y ${filters[2]}`;
                                    }
                                    return "No hay ofertas disponibles";
                                })()}
                            </Text>
                            <TouchableOpacity
                                onPress={clearAllFilters}
                                style={stylesRender.clearSearchButton}
                            >
                                <Text style={stylesRender.clearSearchButtonText}>
                                    Limpiar filtros
                                </Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <>
                            <Ionicons name="briefcase-outline" size={80} color="#E0E0E0" />
                            <Text style={stylesRender.emptyTitle}>
                                No hay ofertas disponibles
                            </Text>
                            <Text style={stylesRender.emptySubtitle}>
                                Intenta de nuevo más tarde o ajusta tus filtros
                            </Text>
                        </>
                    )}
                </View>
            }
        />
    );
};
