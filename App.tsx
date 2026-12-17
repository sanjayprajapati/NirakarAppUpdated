import React from 'react';

import {
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>

      <StatusBar barStyle="dark-content" />

      <SafeAreaView style={styles.container}>

        <View style={styles.content}>

          <Text style={styles.greeting}>
            जय निराकार
          </Text>

          <Text style={styles.title}>
            निराकार सतगुरु
          </Text>

          <Text style={styles.subtitle}>
            Serving Humanity
          </Text>

        </View>

      </SafeAreaView>

    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FAF8F3',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  greeting: {
    fontSize: 32,
    fontWeight: '700',
    color: '#805A35',
    textAlign: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: '500',
    color: '#252525',
    marginTop: 12,
  },

  subtitle: {
    fontSize: 15,
    color: '#757575',
    marginTop: 8,
    letterSpacing: 1,
  },

});

export default App;