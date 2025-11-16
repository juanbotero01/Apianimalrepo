import { useState } from "react";
import {
  ScrollView,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
} from "react-native";
import styles from "../styles/globalStyles";
import { updateAnimal } from "../api/animalsApi";

export default function EditAnimalScreen({ navigation, route }) {
  const { token, animal } = route.params;

  const [form, setForm] = useState(animal);

  const update = (k, v) => setForm({ ...form, [k]: v });

  const allowed = [
    "nombre",
    "raza",
    "descripcion",
    "urlImagen",
    "peso",
    "altura",
    "edad",
    "habitat",
    "especie",
  ];

  const handleUpdate = async () => {
    const payload = Object.fromEntries(
      Object.entries(form).filter(([key]) => allowed.includes(key))
    );

    try {
      await updateAnimal(token, animal._id, payload);
      navigation.goBack();
    } catch {
      Alert.alert("Error", "Could not update animal.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Editar Animal</Text>

      {allowed.map((key) => (
        <TextInput
          key={key}
          style={styles.input}
          placeholder={key}
          value={String(form[key])}
          onChangeText={(v) => update(key, v)}
        />
      ))}

      <TouchableOpacity style={styles.buttonPrimary} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Actualizar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
