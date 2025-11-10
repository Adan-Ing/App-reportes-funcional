import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import ReportCard from '../../components/ReportCard';

interface Report {
  id: number;
  user: string;
  location: string;
  description: string;
  image: string | null;
  time: string;
}

const { width } = Dimensions.get('window');
const isTablet = width >= 768;

export default function Home() {
  const [reports, setReports] = useState<Report[]>([
    {
      id: 1,
      user: 'Javier Ernesto',
      location: 'Diana Laura',
      description: 'Problema con el alumbrado público',
      image: null,
      time: 'Hace 5 horas',
    },
    {
      id: 2,
      user: 'Sebastian Gabriel',
      location: 'Marques del leon',
      description: 'Basura acumulada',
      image: null,
      time: 'Hace 1 horas',
    },
  ]);

  const { newReport } = useLocalSearchParams();
  const router = useRouter();

  useEffect(() => {
    if (newReport) {
      const parsed = JSON.parse(newReport as string);
      setReports(prev => [parsed, ...prev]);
    }
  }, [newReport]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Feed de Reportes</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => router.push('/add-report')}
        >
          <Text style={styles.addButtonText}>+ Agregar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {reports.map(r => (
          <ReportCard key={r.id} report={r} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#023e46ff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: isTablet ? 30 : 15,
    paddingVertical: isTablet ? 20 : 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    minHeight: isTablet ? 80 : 60,
  },
  title: {
    fontSize: isTablet ? 24 : 18,
    fontWeight: 'bold',
    color: '#000',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: isTablet ? 20 : 12,
    paddingVertical: isTablet ? 12 : 8,
    borderRadius: isTablet ? 12 : 8,
    minWidth: isTablet ? 120 : 80,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: isTablet ? 16 : 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: isTablet ? 30 : 15,
    paddingVertical: isTablet ? 20 : 15,
  },
});