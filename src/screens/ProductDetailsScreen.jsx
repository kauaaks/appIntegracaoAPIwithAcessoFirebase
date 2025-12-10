import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ActivityIndicator } from "react-native";
import { getProdutoById } from "../services/api";

export default function ProductDetailsScreen({ route }) {
  const { id } = route.params;
  const [produto, setProduto] = useState(null);

  useEffect(() => {
    getProdutoById(id).then(setProduto);
  }, []);

  if (!produto)
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );

  return (
    <View style={styles.container}>
      <Image source={{ uri: produto.imagem }} style={styles.image} />
      <Text style={styles.nome}>{produto.nome}</Text>
      <Text style={styles.descricao}>{produto.descricao}</Text>
      <Text style={styles.preco}>R$ TESTE</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#111", flex: 1 },
  loading: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#111" },
  image: { width: "100%", height: 300, borderRadius: 10 },
  nome: { color: "#fff", fontSize: 28, fontWeight: "bold", marginTop: 20 },
  descricao: { color: "#aaa", fontSize: 18, marginTop: 10 },
  preco: { color: "#4ade80", fontSize: 24, marginTop: 20, fontWeight: "bold" },
});
