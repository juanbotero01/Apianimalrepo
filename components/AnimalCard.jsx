import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function AnimalCard({ animal, onEdit, onDelete }) {
  const imageUrl = animal.urlImagen || "https://via.placeholder.com/300";

  return (
    <View style={styles.card}>
      <Image source={{ uri: imageUrl }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{animal.nombre}</Text>
        <Text style={styles.breed}>{animal.raza}</Text>

        <Text style={styles.desc} numberOfLines={2}>
          {animal.descripcion}
        </Text>

        <View style={styles.row}>
          <Text style={styles.stat}>⚖ {animal.peso} kg</Text>
          <Text style={styles.stat}>📏 {animal.altura} cm</Text>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity style={styles.editBtn} onPress={onEdit}>
            <Text style={styles.btnText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
            <Text style={styles.btnText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 12,
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    width: "30%",
  },
  image: {
    width: "100%",
    height: 240,
  },
  info: {
    padding: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  breed: {
    fontSize: 16,
    color: "#7D5FFF",
    marginTop: 2,
  },
  desc: {
    color: "#666",
    marginTop: 5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  stat: {
    color: "#444",
    fontSize: 15,
  },
  buttons: {
    flexDirection: "row",
    marginTop: 12,
  },
  editBtn: {
    flex: 1,
    backgroundColor: "#32D99B",
    padding: 10,
    borderRadius: 10,
    marginRight: 6,
    alignItems: "center",
  },
  deleteBtn: {
    flex: 1,
    backgroundColor: "#FF6B6B",
    padding: 10,
    borderRadius: 10,
    marginLeft: 6,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
