import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import styles from "../styles/globalStyles";
import AnimalCard from "../components/AnimalCard";
import { getAnimals, deleteAnimal } from "../api/animalsApi";

export default function AnimalsListScreen({ navigation, route }) {
  const { token } = route.params;
  const [animals, setAnimals] = useState([]);

  const loadAnimals = async () => {
    try {
      const res = await getAnimals(token);
      setAnimals(res.data || []);
    } catch {
      Alert.alert("Error", "Could not load animals.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAnimal(token, id);
      loadAnimals();
    } catch {
      Alert.alert("Error", "Could not delete animal.");
    }
  };

  useEffect(() => {
    const sub = navigation.addListener("focus", loadAnimals);
    return sub;
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Animales</Text>

      <TouchableOpacity
        style={styles.buttonPrimary}
        onPress={() => navigation.navigate("CreateAnimal", { token })}
      >
        <Text style={styles.buttonText}>+ Crear Animal</Text>
      </TouchableOpacity>

      <FlatList
        style={{ marginTop: 20 }}
        data={animals}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <AnimalCard
            animal={item}
            onEdit={() =>
              navigation.navigate("EditAnimal", { token, animal: item })
            }
            onDelete={() => handleDelete(item._id)}
          />
        )}
      />
    </View>
  );
}
