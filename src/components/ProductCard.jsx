import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({ produto, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image source={{ uri: produto.imagem }} style={styles.image} />

      <Text style={styles.nome}>{produto.nome}</Text>
      <Text style={styles.descricao}>{produto.descricao}</Text>
      <Text style={styles.preco}>R$ TESTE</Text>


    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1c1c1e",
    padding: 15,
    marginBottom: 20,
    borderRadius: 12,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  nome: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  descricao: { color: "#aaa", marginTop: 5 },
  preco: { color: "#4ade80", marginTop: 10, fontSize: 20, fontWeight: "bold" },
});
