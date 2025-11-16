import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import styles from "../styles/globalStyles";
import { createAnimal } from "../api/animalsApi";

export default function CreateAnimalScreen({ navigation, route }) {
  const { token } = route.params;

  const [form, setForm] = useState({
    nombre: "",
    raza: "",
    descripcion: "",
    urlImagen: "",
    peso: "",
    altura: "",
  
  });

  const update = (k, v) => setForm({ ...form, [k]: v });

  const handleCreate = async () => {
    const payload = {
      ...form,
      peso: Number(form.peso),
      altura: Number(form.altura),
      edad: Number(form.edad),
    };

    try {
      await createAnimal(token, payload);
      navigation.goBack();
    } catch {
      Alert.alert("Error", "Could not create animal.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Crear Animal</Text>

      {Object.keys(form).map((key) => (
        <TextInput
          key={key}
          style={styles.input}
          placeholder={key}
          value={String(form[key])}
          onChangeText={(v) => update(key, v)}
        />
      ))}

      <TouchableOpacity style={styles.buttonPrimary} onPress={handleCreate}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
