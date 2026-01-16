import { StyleSheet } from "react-native";

export const stylesRender = StyleSheet.create({
    resultsHeader: {
        marginBottom: 12,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        flexGrow: 1,
    },
    searchHeader: {
        fontSize: 16,
        fontWeight: "600",
        color: "#4A6FA5",
        marginBottom: 4,
        marginHorizontal: 4,
    },
    filtersHeader: {
        fontSize: 14,
        fontWeight: "500",
        color: "#666",
        marginBottom: 4,
        marginHorizontal: 4,
    },

    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 60,
        paddingHorizontal: 20,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#666",
        marginTop: 16,
        marginBottom: 8,
        textAlign: "center",
    },
    emptySubtitle: {
        fontSize: 14,
        color: "#999",
        textAlign: "center",
        marginBottom: 16,
        lineHeight: 20,
    },
    clearSearchButton: {
        backgroundColor: "#4A6FA5",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
        marginTop: 8,
    },
    clearSearchButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
    },
});
