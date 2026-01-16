import { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Image,
    Alert,
    RefreshControl,
    Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { FavoriteJob, useFavoriteStore } from "@/store/useFavoriteStore";
import { stylesFavorite } from "./styles.favorite";

type RootStackParamList = {
    job: {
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
    };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "job">;

const FavoritesScreen = () => {
    const navigation = useNavigation<NavigationProp>();
    const { favorites, removeFavorite, clearFavorites, getFavoriteCount } =
        useFavoriteStore();
    const [refreshing, setRefreshing] = useState<boolean>(false);
    const scaleAnim = new Animated.Value(1);

    const handleRefresh = (): void => {
        setRefreshing(true);
        // Simular refresh
        setTimeout(() => setRefreshing(false), 1000);
    };

    const handleJobPress = (job: FavoriteJob): void => {
        Animated.spring(scaleAnim, {
            toValue: 0.98,
            useNativeDriver: true,
        }).start(() => {
            scaleAnim.setValue(1);
        });

        navigation.navigate("job", {
            jobId: job.jobId,
            logo: job.logo,
            titulo: job.titulo,
            name: job.name,
            ubicacion: job.ubicacion,
            category: job.category,
            salary: job.salary,
            fecha: job.fecha,
            description: job.description,
            link: job.link,
        });
    };

    const handleRemoveFavorite = (
        jobId: string | number,
        jobTitle: string,
    ): void => {
        Alert.alert(
            "Eliminar de favoritos",
            `¿Estás seguro de que quieres eliminar "${jobTitle}" de tus favoritos?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: () => removeFavorite(jobId),
                },
            ],
        );
    };

    const handleClearAllFavorites = (): void => {
        if (favorites.length === 0) return;

        Alert.alert(
            "Limpiar todos los favoritos",
            `¿Estás seguro de que quieres eliminar todos los ${favorites.length} trabajos favoritos?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Limpiar todo",
                    style: "destructive",
                    onPress: () => clearFavorites(),
                },
            ],
        );
    };

    const formatDate = (date: Date | string): string => {
        if (date instanceof Date) {
            return date.toLocaleDateString("es-ES", {
                day: "numeric",
                month: "short",
                year: "numeric",
            });
        }
        return new Date(date).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatTimeSince = (date: Date | string): string => {
        const now = new Date();
        const addedDate = date instanceof Date ? date : new Date(date);
        const diffInMs = now.getTime() - addedDate.getTime();
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        if (diffInDays === 0) return "Hoy";
        if (diffInDays === 1) return "Ayer";
        if (diffInDays < 7) return `Hace ${diffInDays} días`;
        if (diffInDays < 30) return `Hace ${Math.floor(diffInDays / 7)} semanas`;
        return formatDate(date);
    };

    if (favorites.length === 0) {
        return (
            <View style={stylesFavorite.emptyContainer}>
                <LinearGradient
                    colors={["#667eea", "#764ba2", "#667eea"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={stylesFavorite.emptyGradient}
                >
                    <View style={stylesFavorite.emptyIconContainer}>
                        <Ionicons name="heart-outline" size={100} color="white" />
                        <View style={stylesFavorite.emptyIconPulse} />
                    </View>
                    <Text style={stylesFavorite.emptyTitle}>No hay favoritos</Text>
                    <Text style={stylesFavorite.emptySubtitle}>
                        Guarda tus trabajos favoritos aquí para acceder fácilmente a ellos
                        más tarde
                    </Text>
                    <TouchableOpacity
                        style={stylesFavorite.exploreButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={stylesFavorite.exploreButtonText}>
                            Explorar Trabajos
                        </Text>
                        <Ionicons name="arrow-forward" size={20} color="white" />
                    </TouchableOpacity>
                </LinearGradient>
                <View style={stylesFavorite.emptyTips}>
                    <Text style={stylesFavorite.tipsTitle}>💡 Consejo</Text>
                    <Text style={stylesFavorite.tipsText}>
                        Toca el ícono ❤️ en cualquier trabajo para agregarlo a favoritos
                    </Text>
                </View>
            </View>
        );
    }

    return (
        <View style={stylesFavorite.container}>
            <LinearGradient
                colors={["#667eea", "#764ba2"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={stylesFavorite.header}
            >
                <View style={stylesFavorite.headerTop}>
                    <View style={stylesFavorite.headerInfo}>
                        <View style={stylesFavorite.titleRow}>
                            <Ionicons name="heart" size={28} color="white" />
                            <Text style={stylesFavorite.headerTitle}>Mis Favoritos</Text>
                        </View>
                        <View style={stylesFavorite.counterContainer}>
                            <View style={stylesFavorite.counterBadge}>
                                <Text style={stylesFavorite.counterText}>
                                    {getFavoriteCount()}
                                </Text>
                            </View>
                            <Text style={stylesFavorite.counterLabel}>
                                trabajos guardados
                            </Text>
                        </View>
                    </View>
                    {favorites.length > 0 && (
                        <TouchableOpacity
                            style={stylesFavorite.clearButton}
                            onPress={handleClearAllFavorites}
                            activeOpacity={0.7}
                        >
                            <LinearGradient
                                colors={["rgba(255,255,255,0.2)", "rgba(255,255,255,0.1)"]}
                                style={stylesFavorite.clearButtonGradient}
                            >
                                <Ionicons name="trash-outline" size={20} color="white" />
                                <Text style={stylesFavorite.clearButtonText}>Limpiar</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    )}
                </View>
            </LinearGradient>

            <ScrollView
                style={stylesFavorite.scrollView}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        colors={["#667eea"]}
                        tintColor="#667eea"
                        progressBackgroundColor="white"
                    />
                }
                showsVerticalScrollIndicator={false}
            >
                <View style={stylesFavorite.listContainer}>
                    {favorites.map((job, index) => (
                        <Animated.View
                            key={`${job.jobId}-${index}`}
                            style={[
                                stylesFavorite.jobCard,
                                {
                                    transform: [{ scale: scaleAnim }],
                                },
                            ]}
                        >
                            <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => handleJobPress(job)}
                                style={stylesFavorite.jobCardContent}
                            >
                                <LinearGradient
                                    colors={[
                                        "rgba(102, 126, 234, 0.05)",
                                        "rgba(118, 75, 162, 0.05)",
                                    ]}
                                    style={stylesFavorite.cardHeader}
                                >
                                    {job.logo ? (
                                        <Image
                                            source={{ uri: job.logo }}
                                            style={stylesFavorite.jobLogo}
                                            resizeMode="contain"
                                        />
                                    ) : (
                                        <View style={stylesFavorite.placeholderLogo}>
                                            <Ionicons name="business" size={28} color="#667eea" />
                                        </View>
                                    )}
                                    <View style={stylesFavorite.jobInfo}>
                                        <View style={stylesFavorite.titleRow}>
                                            <Text style={stylesFavorite.jobTitle} numberOfLines={2}>
                                                {job.titulo}
                                            </Text>
                                            <TouchableOpacity
                                                style={stylesFavorite.removeButton}
                                                onPress={(e) => {
                                                    e.stopPropagation();
                                                    handleRemoveFavorite(job.jobId, job.titulo);
                                                }}
                                                activeOpacity={0.8}
                                            >
                                                <Ionicons name="heart" size={22} color="#ff4757" />
                                            </TouchableOpacity>
                                        </View>
                                        <View style={stylesFavorite.companyRow}>
                                            <Ionicons
                                                name="business-outline"
                                                size={14}
                                                color="#718096"
                                            />
                                            <Text
                                                style={stylesFavorite.companyName}
                                                numberOfLines={1}
                                            >
                                                {job.name}
                                            </Text>
                                        </View>
                                    </View>
                                </LinearGradient>

                                <View style={stylesFavorite.cardDetails}>
                                    <View style={stylesFavorite.detailRow}>
                                        <View style={stylesFavorite.detailItem}>
                                            <View style={stylesFavorite.detailIcon}>
                                                <Ionicons
                                                    name="location-outline"
                                                    size={16}
                                                    color="#667eea"
                                                />
                                            </View>
                                            <Text style={stylesFavorite.detailText} numberOfLines={1}>
                                                {job.ubicacion}
                                            </Text>
                                        </View>
                                        <View style={stylesFavorite.detailItem}>
                                            <View style={stylesFavorite.detailIcon}>
                                                <Ionicons
                                                    name="cash-outline"
                                                    size={16}
                                                    color="#48bb78"
                                                />
                                            </View>
                                            <Text
                                                style={[
                                                    stylesFavorite.detailText,
                                                    stylesFavorite.salaryText,
                                                ]}
                                                numberOfLines={1}
                                            >
                                                {job.salary || "Salario no especificado"}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={stylesFavorite.detailRow}>
                                        <View style={stylesFavorite.detailItem}>
                                            <View style={stylesFavorite.detailIcon}>
                                                <Ionicons
                                                    name="time-outline"
                                                    size={16}
                                                    color="#ed8936"
                                                />
                                            </View>
                                            <Text style={stylesFavorite.detailText}>
                                                Guardado {formatTimeSince(job.addedAt)}
                                            </Text>
                                        </View>
                                        <View style={stylesFavorite.categoryContainer}>
                                            <View style={[stylesFavorite.categoryTag]}>
                                                <Text style={stylesFavorite.categoryText}>
                                                    {job.category}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                <View style={stylesFavorite.cardFooter}>
                                    <View style={stylesFavorite.jobIdContainer}>
                                        <Ionicons name="finger-print" size={12} color="#a0aec0" />
                                        <Text style={stylesFavorite.jobId}>ID: #{job.jobId}</Text>
                                    </View>
                                    <TouchableOpacity
                                        style={stylesFavorite.viewButton}
                                        onPress={(e) => {
                                            e.stopPropagation();
                                            handleJobPress(job);
                                        }}
                                        activeOpacity={0.8}
                                    >
                                        <LinearGradient
                                            colors={["#667eea", "#764ba2"]}
                                            style={stylesFavorite.viewButtonGradient}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                        >
                                            <Text style={stylesFavorite.viewButtonText}>
                                                Ver Detalles
                                            </Text>
                                            <Ionicons name="arrow-forward" size={16} color="white" />
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </View>
                            </TouchableOpacity>
                        </Animated.View>
                    ))}
                </View>
                <View style={stylesFavorite.footerNote}>
                    <Ionicons name="information-circle" size={18} color="#a0aec0" />
                    <Text style={stylesFavorite.footerNoteText}>
                        Desliza hacia abajo para actualizar • Toca ❤️ para eliminar
                    </Text>
                </View>
            </ScrollView>
        </View>
    );
};

export default FavoritesScreen;
