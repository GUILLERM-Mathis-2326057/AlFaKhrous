import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Fiche() {
    const { code } = useLocalSearchParams();

    const [crous, setCrous] = useState(null);

    async function charger() {
        const API = `https://api.croustillant.menu/v1/restaurants/${code}`;
        const reponse = await fetch(API, {
            headers: { "User-Agent": "AlfaKhrous/1.0 (https://github.com/GUILLERM-Mathis-2326057/AlFaKhrous)" },
        });
        const data = await reponse.json();
        setCrous(data.data);
    }

    useEffect(() => {
        charger();
    }, [code]);

    if (crous === null) {
        return (
            <View style={styles.centre}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const type = typeof crous.type === "object" ? crous.type?.libelle : crous.type;
    const zone = typeof crous.zone === "object" ? crous.zone?.libelle : crous.zone;
    const horaires = Array.isArray(crous.horaires)
        ? crous.horaires.join("\n")
        : crous.horaires;

    return (
        <View style={styles.page}>
            {crous.image_url && (
                <Image
                    source={{
                        uri: crous.image_url,
                    }}
                    style={styles.image}
                />
            )}
            <Text style={styles.nom}>{crous.nom}</Text>
            <Text style={styles.info}>Type : {type}</Text>
            <Text style={styles.info}>Adresse : {crous.adresse}</Text>
            <Text style={styles.info}>Zone : {zone}</Text>
            <Text style={styles.info}>
                Horaires : {horaires || "Non renseignés"}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    centre: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    page: {
        flex: 1,
        alignItems: "center",
        padding: 24,
        backgroundColor: "#F2F2F7",
    },
    image: {
        width: 200,
        height: 200,
    },
    nom: {
        fontSize: 28,
        fontWeight: "bold",
        marginVertical: 12,
    },
    info: {
        fontSize: 18,
        marginBottom: 6,
        textAlign: "center",
    },
});