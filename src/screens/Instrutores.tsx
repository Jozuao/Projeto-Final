import React from "react";
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from "react-native";

const instrutores = [
  { id: "1", nome: "Carlos Silva", especialidade: "Musculação", foto: "https://i.pravatar.cc/150?img=1" },
  { id: "2", nome: "Ana Souza", especialidade: "Yoga", foto: "https://i.pravatar.cc/150?img=2" },
  { id: "3", nome: "João Pereira", especialidade: "Crossfit", foto: "https://i.pravatar.cc/150?img=3" },
];

export default function Instrutores({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Instrutores</Text>
      <FlatList
        data={instrutores}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Agendamento")}>
            <Image source={{ uri: item.foto }} style={styles.foto} />
            <View style={{ flex: 1 }}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.especialidade}>{item.especialidade}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  card: {
    flexDirection: "row",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  foto: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  nome: { fontSize: 18, fontWeight: "bold" },
  especialidade: { fontSize: 14, color: "gray" },
});
