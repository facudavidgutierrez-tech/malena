import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { useArticles } from '../hooks/useArticles';
import { SearchBar } from '../components/SearchBar';
import { ArticleCard } from '../components/ArticleCard';
import { UpdateButton } from '../components/UpdateButton';

export default function HomeScreen() {
  const {
    filteredArticles,
    query,
    setQuery,
    isLoading,
    isRefreshing,
    lastUpdated,
    refresh,
    errorMessage,
    articles,
  } = useArticles();

  const showEmpty = query.length >= 2 && filteredArticles.length === 0 && !isLoading;
  const showHint = query.length > 0 && query.length < 2;
  const showNoCache = !isLoading && articles.length === 0;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor="#FAFAFA" barStyle="dark-content" />
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Malena</Text>
        </View>

        {/* Update button */}
        <UpdateButton
          onPress={refresh}
          isLoading={isRefreshing}
          lastUpdated={lastUpdated}
        />

        {/* Loading indicator */}
        {isLoading && (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
        )}

        {/* Error message */}
        {!isLoading && errorMessage && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        )}

        {/* No cache message */}
        {!isLoading && showNoCache && !errorMessage && (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Sin datos. Conectate a internet y presioná Actualizar.
            </Text>
          </View>
        )}

        {/* Search bar */}
        {!isLoading && articles.length > 0 && (
          <SearchBar value={query} onChangeText={setQuery} />
        )}

        {/* Hint */}
        {!isLoading && showHint && (
          <Text style={styles.hint}>Escribí al menos 2 letras para buscar</Text>
        )}

        {/* Empty result */}
        {!isLoading && showEmpty && (
          <Text style={styles.hint}>No se encontraron artículos</Text>
        )}

        {/* Results list */}
        {!isLoading && (
          <FlatList
            data={filteredArticles}
            keyExtractor={(item, index) => `${item.nombre}-${index}`}
            renderItem={({ item }) => <ArticleCard article={item} />}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.list}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A1A1A',
    letterSpacing: 1,
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 18,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#DBEAFE',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
  },
  infoText: {
    color: '#1D4ED8',
    fontSize: 18,
    textAlign: 'center',
  },
  hint: {
    fontSize: 18,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 12,
  },
  list: {
    paddingBottom: 24,
  },
});
