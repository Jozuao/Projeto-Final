import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";

export default function Agendamento() {
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Agendamento</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a data (DD/MM/AAAA)"
        value={data}
        onChangeText={setData}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o horário (HH:MM)"
        value={hora}
        onChangeText={setHora}
      />

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.botaoTexto}>Confirmar Agendamento</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, justifyContent: "center" },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  botaoTexto: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
