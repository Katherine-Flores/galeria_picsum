import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, ActivityIndicator } from "react-native";
import { getPhotos } from "../lib/api";

export function Main() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPhotos() {
      const data = await getPhotos();
      setPhotos(data);
      setLoading(false);
    }
    loadPhotos();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#000" />
        <Text>Cargando fotos...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          textAlign: "center",
          marginTop: 40,
          marginBottom: 10,
        }}
      >
        Galería de Fotos
      </Text>

      <FlatList
        data={photos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              margin: 10,
              backgroundColor: "#f2f2f2",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: item.download_url }}
              style={{ width: "100%", height: 200 }}
              resizeMode="cover"
            />
            <Text style={{ padding: 10, fontWeight: "600" }}>
              Autor: {item.author}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
