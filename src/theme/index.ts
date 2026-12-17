import {useColorScheme} from 'react-native';
import {useAppSelector} from '@/store';
export const spacing={xs:4,sm:8,md:16,lg:24,xl:32};
export const radius={sm:8,md:12,lg:20};
export const typography={body:16,caption:13,heading:24,title:32};
export const light={background:'#FAF8F3',surface:'#FFFFFF',text:'#252525',muted:'#666666',primary:'#805A35',onPrimary:'#FFFFFF',accent:'#E98518',secondary:'#16833D',border:'#DDD5C9',error:'#B3261E',skeleton:'#E8E1D6'};
export const dark={background:'#191713',surface:'#26231E',text:'#FAF8F3',muted:'#C4BDB2',primary:'#E4B77D',onPrimary:'#252525',accent:'#FFAD55',secondary:'#75C98B',border:'#514A40',error:'#FFB4AB',skeleton:'#403A32'};
export function useTheme(){const mode=useAppSelector(s=>s.preferences.mode);const system=useColorScheme();const isDark=mode==='dark'||(mode==='system'&&system==='dark');return {colors:isDark?dark:light,isDark,spacing,radius,typography};}
