import auth from '@/features/auth/session';
import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {persistReducer,persistStore,FLUSH,REHYDRATE,PAUSE,PERSIST,PURGE,REGISTER} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch,useSelector} from 'react-redux';
import preferences from './preferences';
import {baseApi} from '@/services/api/baseApi';
const persistedPreferencesReducer = persistReducer(
  {
    key: 'preferences',
    version: 2,
    migrate: async state => {
      if (!state || state._persist.version >= 2) return state;
      const old = state as typeof state & {mode?: string};
      return {...old, mode: old.mode === "dark" ? "darkPremium" : "natural"};
    },
    storage: AsyncStorage,
  },
  preferences,
);

const rootReducer = combineReducers({
  auth,
  preferences: persistedPreferencesReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export const store = configureStore({
  reducer: rootReducer,

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }).concat(baseApi.middleware),
});
export const persistor=persistStore(store);
export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch=typeof store.dispatch;
export const useAppDispatch=useDispatch.withTypes<AppDispatch>();
export const useAppSelector=useSelector.withTypes<RootState>();
