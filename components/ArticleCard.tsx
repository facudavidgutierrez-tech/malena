import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Article } from '../types/Article';

interface Props {
  article: Article;
}

export function ArticleCard({ article }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{article.nombre}</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Costo:</Text>
        <Text style={styles.value}>${article.costo}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Precio de venta:</Text>
        <Text style={styles.value}>${article.precio_venta}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Proveedor:</Text>
        <Text style={styles.value}>{article.proveedor}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 18,
    color: '#6B7280',
    marginRight: 6,
  },
  value: {
    fontSize: 18,
    color: '#1A1A1A',
    fontWeight: '500',
  },
});
