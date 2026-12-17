import React, {type PropsWithChildren} from 'react';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {View} from 'react-native';
import {store,persistor} from '@/store';
import '@/localization';
export function AppProviders({children}:PropsWithChildren){return <Provider store={store}><SafeAreaProvider><PersistGate persistor={persistor} loading={<View style={{flex:1,backgroundColor:'#FAF8F3'}}/>}>{children}</PersistGate></SafeAreaProvider></Provider>;}
