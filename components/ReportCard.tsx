import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Report {
  id: number;
  user: string;
  location: string;
  time: string;
  description: string;
  image: string | null;
}

export default function ReportCard({ report }: { report: Report }) {
  return (
    <View style={styles.card}>
      <View style={styles.userInfo}>
        <View style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{report.user}</Text>
          <Text style={styles.location}>{report.location}</Text>
        </View>
        <Text style={styles.time}>{report.time}</Text>
      </View>

      {report.image ? (
        <Image source={{ uri: report.image }} style={styles.image} />
      ) : (
        <View style={styles.imageBox}>
          <Text style={styles.imageText}>📷</Text>
          <Text style={styles.imageLabel}>Sin imagen</Text>
        </View>
      )}

      <Text style={styles.description}>{report.description}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>👍 Me gusta</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>💬 Comentar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>📤 Compartir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: '#D9E3F0',
    marginRight: 10,
  },
  name: {
    fontWeight: '600',
    fontSize: 15,
  },
  location: {
    fontSize: 12,
    color: '#555',
  },
  time: {
    fontSize: 12,
    color: '#888',
  },
  imageBox: {
    backgroundColor: '#F8F8F8',
    height: 130,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 10,
  },
  imageText: {
    fontSize: 35,
  },
  imageLabel: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
  },
  description: {
    fontSize: 14,
    marginBottom: 10,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderColor: '#EEE',
    paddingTop: 10,
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
  actionText: {
    fontSize: 12,
    color: '#555',
  },
});