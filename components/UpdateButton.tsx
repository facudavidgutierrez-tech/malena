import React from 'react';
import { TouchableOpacity, Text, View, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  onPress: () => void;
  isLoading: boolean;
  lastUpdated: string | null;
}

export function UpdateButton({ onPress, isLoading, lastUpdated }: Props) {
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        disabled={isLoading}
        activeOpacity={0.7}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" size={28} />
        ) : (
          <Ionicons name="refresh" size={28} color="#FFFFFF" />
        )}
        <Text style={styles.text}>
          {isLoading ? 'Actualizando...' : 'Actualizar datos'}
        </Text>
      </TouchableOpacity>
      {lastUpdated && (
        <Text style={styles.date}>Última actualización: {lastUpdated}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 10,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  date: {
    marginTop: 6,
    fontSize: 18,
    color: '#6B7280',
    textAlign: 'center',
  },
});
