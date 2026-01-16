import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface IError {
    getJob: () => void;
}

export const Error = ({ getJob }: IError) => {
    return (
        <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={80} color="#FF6B6B" />
            <Text style={styles.errorTitle}>Error al cargar</Text>
            <Text style={styles.errorSubtitle}>
                No se pudieron cargar las ofertas de trabajo
            </Text>
            <TouchableOpacity onPress={() => getJob()} style={styles.retryButton}>
                <Ionicons name="refresh" size={18} color="#FFFFFF" />
                <Text style={styles.retryButtonText}>Reintentar</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 60,
    },
    errorTitle: {
        fontSize: 20,
        fontWeight: "600",
        color: "#FF6B6B",
        marginTop: 16,
        marginBottom: 8,
    },
    errorSubtitle: {
        fontSize: 16,
        color: "#666",
        textAlign: "center",
        marginBottom: 24,
        lineHeight: 22,
    },
    retryButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#4A6FA5",
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
        gap: 8,
    },
    retryButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
});
