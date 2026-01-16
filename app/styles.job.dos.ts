export const tagsStyles = {
    body: {
        fontSize: 15,
        color: '#4a5568',
        lineHeight: 24,
    },
    p: {
        marginVertical: 8,
        lineHeight: 24,
    },
    h1: {
        fontSize: 24,
        fontWeight: '700' as const,
        marginVertical: 12,
        color: '#2d3748',
    },
    h2: {
        fontSize: 20,
        fontWeight: '600' as const,
        marginVertical: 10,
        color: '#2d3748',
    },
    h3: {
        fontSize: 18,
        fontWeight: '600' as const,
        marginVertical: 8,
        color: '#2d3748',
    },
    h4: {
        fontSize: 16,
        fontWeight: '500' as const,
        marginVertical: 6,
        color: '#2d3748',
    },
    h5: {
        fontSize: 15,
        fontWeight: '500' as const,
        marginVertical: 4,
        color: '#2d3748',
    },
    h6: {
        fontSize: 14,
        fontWeight: '500' as const,
        marginVertical: 4,
        color: '#2d3748',
    },
    a: {
        color: '#3182ce',
        textDecorationLine: 'underline',
    },
    ul: {
        marginVertical: 8,
    },
    ol: {
        marginVertical: 8,
    },
    li: {
        marginVertical: 4,
    },
    blockquote: {
        backgroundColor: '#f7fafc',
        borderLeftWidth: 4,
        borderLeftColor: '#cbd5e0',
        paddingLeft: 12,
        paddingVertical: 8,
        marginVertical: 12,
        fontStyle: 'italic',
    },
} as const;

export const classesStyles = {
    'job-description': {
        fontSize: 16,
        lineHeight: 26,
    },
    'highlight': {
        backgroundColor: '#fffacd',
        padding: 4,
        borderRadius: 4,
    },
};