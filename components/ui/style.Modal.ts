import { StyleSheet } from "react-native";

export const stylesModal = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "flex-end",
    },
    modalContent: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: "85%",
    },
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#EAEAEA",
    },
    modalTitleContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#2C3E50",
    },
    modalFilterBadge: {
        backgroundColor: "#4A6FA5",
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    modalFilterBadgeText: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "600",
    },
    closeButton: {
        padding: 4,
    },
    filterTabs: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderBottomColor: "#EAEAEA",
        position: "relative",
    },
    filterTab: {
        flex: 1,
        paddingVertical: 16,
        alignItems: "center",
        position: "relative",
    },
    filterTabActive: {
        borderBottomWidth: 2,
        borderBottomColor: "#4A6FA5",
    },
    filterTabText: {
        fontSize: 16,
        color: "#666",
        fontWeight: "500",
    },
    filterTabTextActive: {
        color: "#4A6FA5",
        fontWeight: "600",
    },
    tabIndicator: {
        position: "absolute",
        top: 12,
        right: "30%",
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#4A6FA5",
    },
    filterList: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        paddingBottom: 20,
    },
    filterItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0",
    },
    filterItemSelected: {
        backgroundColor: "#E8F4FF",
        borderRadius: 8,
        marginVertical: 4,
    },
    filterItemContent: {
        flex: 1,
    },
    filterItemText: {
        fontSize: 16,
        color: "#2C3E50",
        marginBottom: 2,
    },
    filterItemTextSelected: {
        color: "#4A6FA5",
        fontWeight: "500",
    },
    filterItemSubtext: {
        fontSize: 12,
        color: "#999",
        fontStyle: "italic",
    },
    modalActions: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: "#EAEAEA",
        backgroundColor: "#F8F9FA",
    },

    clearFiltersButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: "#F0F4F8",
        gap: 8,
    },
    clearFiltersText: {
        fontSize: 14,
        color: "#666",
        fontWeight: "500",
    },
    actionButtonsContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    cancelButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
        backgroundColor: "#F0F4F8",
    },
    cancelButtonText: {
        fontSize: 14,
        color: "#666",
        fontWeight: "500",
    },
    applyFiltersButton: {
        backgroundColor: "#4A6FA5",
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 8,
    },
    applyFiltersButtonDisabled: {
        backgroundColor: "#CCCCCC",
    },
    applyFiltersText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
    },
});
