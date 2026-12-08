import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import CrousCard from "../components/CrousCard";

const API = "https://api.croustillant.menu/v1/restaurants";

export default function Recherche() {
  const [crous, setCrous] = useState(null);
  const [favoris, setFavoris] = useState([]);
  const [favorisSeulement, setFavorisSeulement] = useState(false);

  function mettreEnFavori(code) {
    if (favoris.includes(code)) {
      setFavoris(favoris.filter((c) => c !== code));
    } else {
      setFavoris([...favoris, code]);
    }
  }

  async function charger() {
    const reponse = await fetch(API, {
      headers: { "User-Agent": "MonAppCrous/1.0 (ton-email@exemple.fr)" },
    });
    const data = await reponse.json();
    const liste = data.data.map((r) => ({
      code: r.code,
      nom: r.nom,
      image: r.image_url,
    }));
    setCrous(liste);
  }

  useEffect(() => {
    charger();
  }, []);

  if (crous === null) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  const visibles = favorisSeulement
    ? crous.filter((c) => favoris.includes(c.code))
    : crous;

  return (
    <FlatList
      data={visibles}
      keyExtractor={(item) => String(item.code)}
      numColumns={2}
      columnWrapperStyle={styles.ligne}
      contentContainerStyle={styles.liste}
      extraData={favoris}
      ListHeaderComponent={
        <View style={styles.entete}>
          <Text style={styles.compteur}>{favoris.length} favoris</Text>
          <Pressable
            style={styles.bouton}
            onPress={() => setFavorisSeulement(!favorisSeulement)}
          >
            <Text style={styles.boutonTexte}>
              {favorisSeulement ? "Voir tout" : "Mes favoris"}
            </Text>
          </Pressable>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.vide}>Aucun CROUS en favori pour l'instant.</Text>
      }
      renderItem={({ item }) => (
        <Pressable
          style={{ flex: 1 }}
          onPress={() => router.push(`/crous/${item.code}`)}
        >
          <CrousCard
            code={item.code}
            nom={item.nom}
            image={item.image}
            favori={favoris.includes(item.code)}
            onFavori={() => mettreEnFavori(item.code)}
          />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  liste: {
    padding: 12,
    backgroundColor: "#F2F2F7",
  },
  ligne: {
    gap: 12,
  },
  entete: {
    marginBottom: 12,
    gap: 8,
  },
  titre: {
    fontSize: 28,
    fontWeight: "bold",
  },
  compteur: {
    fontSize: 16,
    color: "#666",
  },
  bouton: {
    alignSelf: "flex-start",
    backgroundColor: "#3B5BDB",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  boutonTexte: {
    color: "white",
    fontWeight: "bold",
  },
  vide: {
    textAlign: "center",
    color: "#666",
    marginTop: 40,
  },
});