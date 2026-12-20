import appCheck from '@react-native-firebase/app-check';

let initialization: Promise<void> | null = null;

export function initializeAppCheck(): Promise<void> {
  if (!initialization) {
    initialization = (async () => {
      const provider =
        appCheck().newReactNativeFirebaseAppCheckProvider();

      provider.configure({
        android: {
          provider: __DEV__ ? 'debug' : 'playIntegrity',
        },
      });

      await appCheck().initializeAppCheck({
        provider,
        isTokenAutoRefreshEnabled: true,
      });

      if (__DEV__) {
        console.log('[AppCheck] Initialized');
      }
    })().catch(error => {
      initialization = null;
      throw error;
    });
  }

  return initialization;
}

export async function getAppCheckToken(
  forceRefresh = false,
): Promise<string> {
  await initializeAppCheck();

  const result = await appCheck().getToken(forceRefresh);

  return result.token;
}