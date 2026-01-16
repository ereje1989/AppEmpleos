import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export const Loading = () => {
    return (
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4A6FA5" />
            <Text style={styles.loadingText}>Cargando ofertas...</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 60,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: "#666",
        fontWeight: "500",
    },
});
