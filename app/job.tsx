import { useState } from "react";
import {
    Alert,
    Dimensions,
    Image,
    Linking,
    ScrollView,
    Share,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { RouteProp, useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import RenderHTML from "react-native-render-html";

import { useFavoriteJob } from "@/hooks/useFavoriteJob";
import { RootStackParamList } from "@/interface/jobs";
import { stylesJob } from "./styles.job";
import { classesStyles, tagsStyles } from "./styles.job.dos";

type JobScreenRouteProp = RouteProp<RootStackParamList, "job">;

type JobParams = {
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

const { width } = Dimensions.get("window");

const JobScreen = () => {
    const route = useRoute<JobScreenRouteProp>();
    const params = route.params as JobParams;

    const {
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
    } = params;

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const formattedFecha =
        fecha instanceof Date
            ? fecha.toLocaleDateString()
            : typeof fecha === "string"
                ? new Date(fecha).toLocaleDateString()
                : "Fecha no disponible";

    const htmlContent = description || "<p>No hay descripción disponible</p>";

    const { isJobFavorite, handleToggleFavorite } = useFavoriteJob({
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
    });

    const handleOpenJobLink = async (): Promise<void> => {
        if (!link) {
            Alert.alert(
                "Enlace no disponible",
                "No hay un enlace externo disponible para esta vacante.",
                [{ text: "OK" }],
            );
            return;
        }

        try {
            setIsLoading(true);

            const supported = await Linking.canOpenURL(link);

            if (supported) {
                await Linking.openURL(link);
            } else {
                Alert.alert("Error", `No se puede abrir este enlace: ${link}`, [
                    { text: "OK" },
                ]);
            }
        } catch (error) {
            console.error("Error al abrir el enlace:", error);
            Alert.alert(
                "Error",
                "Ocurrió un error al intentar abrir el enlace. Por favor, inténtalo de nuevo.",
                [{ text: "OK" }],
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleShareJob = async (): Promise<void> => {
        try {
            const shareMessage = `💰 Oportunidad de empleo:\n\n${titulo}\n\n🏢 Empresa: ${name}\n📍 Ubicación: ${ubicacion}\n📋 Categoría: ${category}\n💰 Salario: ${salary}\n\n🔗 Enlace: ${link || "No disponible"}\n\n#Empleo #Trabajo #Vacante #${category.replace(/\s+/g, "")}`;

            const result = await Share.share(
                {
                    message: shareMessage,
                    title: `Vacante: ${titulo}`,
                    url: link || undefined,
                },
                {
                    dialogTitle: "Compartir vacante",
                    subject: `Vacante: ${titulo}`,
                    tintColor: "#667eea",
                },
            );

            if (result.action === Share.sharedAction) {
                console.log("Vacante compartida exitosamente");
            }
        } catch (error) {
            console.error("Error al compartir:", error);
            Alert.alert(
                "Error",
                "No se pudo compartir la vacante. Por favor, inténtalo de nuevo.",
                [{ text: "OK" }],
            );
        }
    };

    const showShareOptions = (): void => {
        Alert.alert(
            "Compartir vacante",
            "Selecciona cómo quieres compartir esta vacante:",
            [
                {
                    text: "Compartir en general",
                    onPress: handleShareJob,
                },
                {
                    text: "Copiar enlace",
                    onPress: () => {
                        if (link) {
                            console.log("Enlace copiado:", link);
                            Alert.alert(
                                "Copiado",
                                "El enlace ha sido copiado al portapapeles",
                            );
                        } else {
                            Alert.alert("Error", "No hay enlace disponible para copiar");
                        }
                    },
                },
                {
                    text: "Cancelar",
                    style: "cancel",
                },
            ],
        );
    };

    return (
        <ScrollView style={stylesJob.container}>
            <LinearGradient
                colors={["#667eea", "#764ba2"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={stylesJob.gradientHeader}
            >
                <View style={stylesJob.headerContent}>
                    <Text style={stylesJob.title}>Detalles del Empleos</Text>
                    <Text style={stylesJob.subtitle}>
                        {titulo && titulo !== "N/A" ? titulo : "No proporcionado"}
                    </Text>
                </View>

                <TouchableOpacity
                    style={stylesJob.favoriteHeaderButton}
                    onPress={handleToggleFavorite}
                >
                    <Ionicons
                        name={isJobFavorite ? "heart" : "heart-outline"}
                        size={26}
                        color={isJobFavorite ? "#ff4757" : "white"}
                    />
                </TouchableOpacity>
            </LinearGradient>

            <View style={stylesJob.card}>
                <View style={stylesJob.companySection}>
                    {logo && (
                        <View style={stylesJob.logoWrapper}>
                            <Image
                                source={{ uri: logo }}
                                style={stylesJob.logo}
                                resizeMode="contain"
                            />
                        </View>
                    )}
                    <View style={stylesJob.companyInfo}>
                        <Text style={stylesJob.companyName}>{name}</Text>
                        <View style={stylesJob.locationContainer}>
                            <Text style={stylesJob.locationText}>📍 {ubicacion}</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={stylesJob.favoriteIconButton}
                        onPress={handleToggleFavorite}
                    >
                        <Ionicons
                            name={isJobFavorite ? "heart" : "heart-outline"}
                            size={24}
                            color={isJobFavorite ? "#ff4757" : "#667eea"}
                        />
                    </TouchableOpacity>
                </View>

                <View style={stylesJob.infoGrid}>
                    <View style={stylesJob.infoItem}>
                        <Text style={stylesJob.infoLabel}>Categoría</Text>
                        <View style={[stylesJob.tag, stylesJob.categoryTag]}>
                            <Text style={stylesJob.tagText}>{category}</Text>
                        </View>
                    </View>

                    <View style={stylesJob.infoItem}>
                        <Text style={stylesJob.infoLabel}>Salario</Text>
                        <View style={[stylesJob.tag, stylesJob.salaryTag]}>
                            <Text style={stylesJob.salaryText}>
                                {salary && salary !== " " ? salary : "No proporcionado"}
                            </Text>
                        </View>
                    </View>

                    <View style={stylesJob.infoItem}>
                        <Text style={stylesJob.infoLabel}>Publicado</Text>
                        <Text style={stylesJob.infoValue}>{formattedFecha}</Text>
                    </View>

                    <View style={stylesJob.infoItem}>
                        <Text style={stylesJob.infoLabel}>ID del Empleo</Text>
                        <Text style={stylesJob.infoValue}>#{jobId}</Text>
                    </View>

                    {link && (
                        <View style={[stylesJob.infoItem, stylesJob.fullWidthItem]}>
                            <Text style={stylesJob.infoLabel}>Enlace externo</Text>
                            <TouchableOpacity onPress={handleOpenJobLink}>
                                <Text style={stylesJob.linkText} numberOfLines={1}>
                                    🔗 {link.length > 40 ? `${link.substring(0, 40)}...` : link}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                <View style={stylesJob.descriptionSection}>
                    <Text style={stylesJob.sectionTitle}>Descripción del Puesto</Text>
                    <View style={stylesJob.descriptionContainer}>
                        <RenderHTML
                            contentWidth={width - 70}
                            source={{ html: htmlContent }}
                            tagsStyles={tagsStyles}
                            classesStyles={classesStyles}
                            baseStyle={{
                                color: "#4a5568",
                                fontSize: 15,
                                lineHeight: 24,
                            }}
                            enableExperimentalBRCollapsing={true}
                            enableExperimentalGhostLinesPrevention={true}
                            renderersProps={{
                                img: {
                                    enableExperimentalPercentWidth: true,
                                },
                            }}
                        />
                    </View>
                </View>

                <View style={stylesJob.actionSection}>
                    <TouchableOpacity
                        style={[stylesJob.button, isLoading && stylesJob.buttonDisabled]}
                        onPress={handleOpenJobLink}
                        disabled={isLoading}
                    >
                        <Text style={stylesJob.buttonText}>
                            {isLoading ? "Abriendo..." : "Postularme Ahora"}
                        </Text>
                    </TouchableOpacity>

                    <View style={stylesJob.actionRow}>
                        <TouchableOpacity
                            style={[
                                stylesJob.actionButton,
                                stylesJob.favoriteActionButton,
                                isJobFavorite && stylesJob.favoriteActiveButton,
                            ]}
                            onPress={handleToggleFavorite}
                        >
                            <Ionicons
                                name={isJobFavorite ? "heart" : "heart-outline"}
                                size={20}
                                color={isJobFavorite ? "#ff4757" : "#718096"}
                            />
                            <Text
                                style={[
                                    stylesJob.actionButtonText,
                                    isJobFavorite && stylesJob.favoriteActiveText,
                                ]}
                            >
                                {isJobFavorite ? "En Favoritos" : "Favorito"}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[stylesJob.actionButton, stylesJob.shareButton]}
                            onPress={showShareOptions}
                        >
                            <Ionicons name="share-outline" size={20} color="#667eea" />
                            <Text
                                style={[stylesJob.actionButtonText, stylesJob.shareButtonText]}
                            >
                                Compartir
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

export default JobScreen;
