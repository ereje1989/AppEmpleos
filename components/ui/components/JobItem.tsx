import { memo } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useFavoriteJob } from "@/hooks/useFavoriteJob";
import { JobItemProps } from "@/interface/components/ui";
import { stylesJobitems } from "./style.JobItem";

export const JobItem = memo(
    ({ item, navigation, formatJobType, formatDate }: JobItemProps) => {
        const { isJobFavorite, handleToggleFavorite } = useFavoriteJob({
            jobId: item.id || "",
            logo: item.company_logo,
            titulo: item.title || "Sin título",
            name: item.company_name || "Empresa desconocida",
            ubicacion:
                item.candidate_required_location || "Ubicación no especificada",
            category: item.category || "Sin categoría",
            salary: item.salary || "Salario no especificado",
            fecha: item.publication_date || new Date(),
            description: item.description || "Sin descripción",
            link: item.url || "",
        });

        return (
            <TouchableOpacity style={stylesJobitems.card} activeOpacity={0.7}>
                <View style={stylesJobitems.cardHeader}>
                    {item.company_logo ? (
                        <Image
                            source={{ uri: item.company_logo }}
                            style={stylesJobitems.companyLogo}
                            resizeMode="contain"
                        />
                    ) : (
                        <View style={stylesJobitems.logoPlaceholder}>
                            <Text style={stylesJobitems.logoText}>
                                {item.company_name && item.company_name !== "N/A"
                                    ? item.company_name.charAt(0)
                                    : "C"}
                            </Text>
                        </View>
                    )}
                    <View style={stylesJobitems.companyInfo}>
                        <Text style={stylesJobitems.companyName} numberOfLines={1}>
                            {item.company_name}
                        </Text>
                        <View style={stylesJobitems.metaInfo}>
                            <View style={stylesJobitems.locationContainer}>
                                <Ionicons name="location-outline" size={14} color="#666" />
                                <Text style={stylesJobitems.locationText} numberOfLines={1}>
                                    {item.candidate_required_location || "Remoto"}
                                </Text>
                            </View>
                            <View style={stylesJobitems.jobMetaRow}>
                                {item.category && (
                                    <View style={stylesJobitems.metaBadge}>
                                        <Ionicons name="folder-outline" size={12} color="#666" />
                                        <Text
                                            style={stylesJobitems.metaBadgeText}
                                            numberOfLines={1}
                                        >
                                            {item.category}
                                        </Text>
                                    </View>
                                )}
                                {item.job_type && (
                                    <View
                                        style={[
                                            stylesJobitems.metaBadge,
                                            stylesJobitems.jobTypeBadge,
                                            item.job_type.toLowerCase().includes("full") &&
                                            stylesJobitems.fullTimeBadge,
                                            item.job_type.toLowerCase().includes("part") &&
                                            stylesJobitems.partTimeBadge,
                                            item.job_type.toLowerCase().includes("contract") &&
                                            stylesJobitems.contractBadge,
                                        ]}
                                    >
                                        <Ionicons name="time-outline" size={12} color="#666" />
                                        <Text
                                            style={stylesJobitems.metaBadgeText}
                                            numberOfLines={1}
                                        >
                                            {formatJobType(item.job_type)}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    </View>
                    <View style={stylesJobitems.headerRightSection}>
                        <View style={stylesJobitems.dateBadge}>
                            <Text style={stylesJobitems.dateText}>
                                {formatDate(item.publication_date)}
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={stylesJobitems.favoriteButton}
                            onPress={handleToggleFavorite}
                        >
                            <Ionicons
                                name={isJobFavorite ? "heart" : "heart-outline"}
                                size={20}
                                color={isJobFavorite ? "#ff4757" : "#666"}
                            />
                        </TouchableOpacity>
                    </View>
                </View>
                <Text style={stylesJobitems.jobTitle} numberOfLines={2}>
                    {item.title && item.title !== "N/A" ? item.title : "No proporcionado"}
                </Text>
                <View style={stylesJobitems.cardFooter}>
                    <View style={stylesJobitems.salaryContainer}>
                        <Ionicons name="cash-outline" size={16} color="#4CAF50" />
                        <Text style={stylesJobitems.salaryText}>
                            {item.salary && item.salary !== "N/A"
                                ? item.salary
                                : "Salario competitivo"}
                        </Text>
                    </View>
                    <TouchableOpacity
                        style={stylesJobitems.applyButton}
                        onPress={() =>
                            navigation.navigate("job", {
                                jobId: item.id || "",
                                logo: item.company_logo,
                                name: item.company_name || "",
                                ubicacion: item.candidate_required_location || "",
                                category: item.category || "",
                                salary: item.salary || "",
                                fecha: item.publication_date || new Date(),
                                titulo: item.title || "",
                                description: item.description || "",
                                link: item.url || "",
                            })
                        }
                    >
                        <Text style={stylesJobitems.applyButtonText}>Ver detalles</Text>
                        <Ionicons name="chevron-forward" size={16} color="#4A6FA5" />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        );
    },
);

JobItem.displayName = "JobItem";
