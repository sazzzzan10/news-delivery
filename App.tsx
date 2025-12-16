import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import RootNavigator from './src/navigation/rootnavigator';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';
import {store} from './src/store';
// import { Profiler } from 'react';

export default function App() {
  return (
      <Provider store={store}>

          <NavigationContainer >
              <RootNavigator />
          </NavigationContainer>
      </Provider>
 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
