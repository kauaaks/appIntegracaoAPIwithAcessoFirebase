import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { getProdutos } from "../services/api";
import ProductCard from "../components/ProductCard";

export default function HomeScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregar() {
    try {
      const dados = await getProdutos();
      setProdutos(dados);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  if (loading)
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.logout} onPress={() => signOut(auth)}>
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Produtos Nike</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard produto={item} onPress={() => navigation.navigate("ProductDetails", { id: item.id })} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 15 },
  loading: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#111" },
  title: { color: "#fff", fontSize: 26, fontWeight: "bold", marginBottom: 15 },
  logout: {
    alignSelf: "flex-end",
    backgroundColor: "#ef4444",
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
  logoutText: { color: "#fff", fontWeight: "bold" },
});
