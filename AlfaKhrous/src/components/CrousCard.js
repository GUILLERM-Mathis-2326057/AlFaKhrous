import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CrousCard({ code, nom, image, favori, onFavori }) {
    return (
        <View style={[styles.carte, favori && styles.carteFavorite]}>
            {image && <Image source={{ uri: image }} style={styles.image} />}
            <Text style={styles.code}>#{code}</Text>
            <Text style={styles.nom}>{nom}</Text>

            <Pressable style={styles.bouton} onPress={onFavori}>
                <Text style={styles.boutonTexte}>
                    {favori ? "Retirer" : "Favori"}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    carte: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "white",
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: "transparent",
    },
    carteFavorite: {
        borderColor: "#F59F00",
        backgroundColor: "#FFF9DB",
    },
    image: {
        width: 100,
        height: 100,
    },
    code: {
        color: "#999",
        fontSize: 13,
    },
    nom: {
        fontSize: 17,
        fontWeight: "bold",
        marginBottom: 8,
    },
    bouton: {
        backgroundColor: "#E03131",
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 14,
    },
    boutonTexte: {
        color: "white",
        fontWeight: "bold",
        fontSize: 13,
    },
});