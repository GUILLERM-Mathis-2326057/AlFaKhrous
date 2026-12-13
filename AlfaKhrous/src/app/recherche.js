import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import CrousCard from "../components/CrousCard";

const API = "https://api.croustillant.menu/v1/restaurants";

export default function Recherche() {
  const [crous, setCrous] = useState(null);
  const [favoris, setFavoris] = useState([]);
  const [favorisSeulement, setFavorisSeulement] = useState(false);
  const [recherche, setRecherche] = useState("");

  function mettreEnFavori(code) {
    let nouveaux;
    if (favoris.includes(code)) {
      nouveaux = favoris.filter((c) => c !== code);
    } else {
      nouveaux = [...favoris, code];
    }
    setFavoris(nouveaux);
    AsyncStorage.setItem("favoris", JSON.stringify(nouveaux));
  }

  async function chargerFavoris() {
    const texte = await AsyncStorage.getItem("favoris");
    if (texte !== null) {
      setFavoris(JSON.parse(texte));
    }
  }

  async function charger() {
    const reponse = await fetch(API, {
      headers: {
        "User-Agent":
          "AlfaKhrous/1.0 (https://github.com/GUILLERM-Mathis-2326057/AlFaKhrous)",
      },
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
    chargerFavoris();
  }, []);

  if (crous === null) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  const visibles = crous.filter(
    (c) =>
      (!favorisSeulement || favoris.includes(c.code)) &&
      c.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <View style={styles.conteneur}>
      <View style={styles.entete}>
        <TextInput
          style={styles.champ}
          placeholder="Rechercher un CROUS..."
          value={recherche}
          onChangeText={setRecherche}
        />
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

      <FlatList
        data={visibles}
        keyExtractor={(item) => String(item.code)}
        numColumns={2}
        columnWrapperStyle={styles.ligne}
        contentContainerStyle={styles.liste}
        extraData={favoris}
        ListEmptyComponent={
          <Text style={styles.vide}>Aucun CROUS trouvé.</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  liste: {
    padding: 12,
  },
  ligne: {
    gap: 12,
  },
  entete: {
    padding: 12,
    paddingBottom: 0,
    gap: 8,
  },
  champ: {
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    fontSize: 16,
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