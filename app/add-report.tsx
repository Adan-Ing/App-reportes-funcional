import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  city?: string; 
}

export default function AddReport() {
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const router = useRouter();

  const getLocation = async () => {
    setLoadingLocation(true);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'No se pudo acceder a la ubicación');
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const addressResponse = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      if (addressResponse.length > 0) {
        const address = addressResponse[0];
        let readableAddress = '';
        let city = '';

        if (address.street && address.streetNumber) {
          readableAddress += `${address.street} #${address.streetNumber}`;
        } else if (address.street) {
          readableAddress += address.street;
        }

        if (address.city) {
          city = address.city;
          if (readableAddress) readableAddress += ', ';
          readableAddress += address.city;
        } else if (address.subregion) {
          city = address.subregion;
          if (readableAddress) readableAddress += ', ';
          readableAddress += address.subregion;
        }

        if (address.region) {
          if (readableAddress) readableAddress += ', ';
          readableAddress += address.region;
        }

        if (!readableAddress) {
          readableAddress = `Ubicación: ${loc.coords.latitude.toFixed(4)}, ${loc.coords.longitude.toFixed(4)}`;
        }

        if (!city && address.region) {
          city = address.region;
        }

        setLocation({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          address: readableAddress,
          city: city,
        });

        Alert.alert('Ubicación obtenida', `Ubicación: ${readableAddress}`);
      }
    } catch (error) {
      console.error('Error obteniendo ubicación:', error);
      Alert.alert('Error', 'No se pudo obtener la ubicación');
    } finally {
      setLoadingLocation(false);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'No se pudo acceder a la cámara');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
    }
  };

  const submitReport = () => {
    if (!description.trim()) {
      Alert.alert('Error', 'Por favor describe el problema');
      return;
    }
    if (!image) {
      Alert.alert('Error', 'Por favor toma una foto del problema');
      return;
    }
    if (!location) {
      Alert.alert('Error', 'Por favor activa la ubicación');
      return;
    }

    const newReport = {
      id: Date.now(),
      user: 'Usuario Actual',
      location: location.address,
      city: location.city, 
      description: description.trim(),
      image,
      time: 'Hace un momento',
    };

    console.log('Nuevo reporte:', newReport);
    router.back();
    router.push({
      pathname: '/',
      params: { newReport: JSON.stringify(newReport) },
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Agregar nuevo reporte</Text>

      <TextInput
        style={styles.textInput}
        placeholder="Describe el problema..."
        placeholderTextColor="#666"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />

      <TouchableOpacity
        style={[styles.button, styles.locationButton]}
        onPress={getLocation}
        disabled={loadingLocation}
      >
        {loadingLocation ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <>
            <Text style={styles.buttonText}>📍 Obtener ubicación</Text>
            {location && <Text style={styles.successText}>✓ {location.address}</Text>}
          </>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.cameraButton]} onPress={pickImage}>
        <Text style={styles.buttonText}>📸 Tomar foto</Text>
        {image && <Text style={styles.successText}>✓ Foto capturada</Text>}
      </TouchableOpacity>

      {image && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.imagePreview} resizeMode="cover" />
          <Text style={styles.imageText}>Vista previa de la imagen</Text>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.submitButton,
          (!description || !image || !location) && styles.submitButtonDisabled,
        ]}
        onPress={submitReport}
        disabled={!description || !image || !location}
      >
        <Text style={styles.submitButtonText}>🚀 Enviar Reporte</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 20,
    textAlign: 'center',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#f9f9f9',
    marginBottom: 15,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
  },
  locationButton: {
    backgroundColor: '#93c734ff',
    borderColor: '#669b2aff',
  },
  cameraButton: {
    backgroundColor: '#93c734ff',
    borderColor: '#669b2aff',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  successText: {
    color: '#ffffff',
    fontSize: 12,
    marginTop: 5,
    fontWeight: '500',
    textAlign: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#cccccc',
  },
  imageText: {
    marginTop: 8,
    fontSize: 14,
    color: '#666666',
  },
  submitButton: {
    backgroundColor: '#0044ffff',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#0044ffff',
  },
  submitButtonDisabled: {
    backgroundColor: '#5b6770ff',
    borderColor: '#3c3f41ff',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
