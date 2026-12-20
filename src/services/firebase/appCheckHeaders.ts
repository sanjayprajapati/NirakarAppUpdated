import {getAppCheckToken} from './appCheck';
export async function attachAppCheck(headers: Headers): Promise<Headers> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const token = await Promise.race([
      getAppCheckToken(),
      new Promise<never>((_, reject) => {timer = setTimeout(() => reject(new Error('App Check timeout')), 5000);}),
    ]);
    if (token) headers.set('X-Firebase-AppCheck', token);
  } catch {
    if (__DEV__) console.warn('[AppCheck] API token unavailable');
  } finally {if (timer !== undefined) clearTimeout(timer);}
  return headers;
}
