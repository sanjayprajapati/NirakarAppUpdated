import {useColorScheme} from 'react-native';
import {useAppSelector} from '@/store';
import type {Mode} from '@/store/preferences';
export const spacing={xs:4,sm:8,md:16,lg:24,xl:32};
export const radius={sm:8,md:14,lg:18};
export const typography={body:15,caption:13,heading:21,title:28};
export const light={background:'#F7F5EC',surface:'#FFFEF9',text:'#26382A',muted:'#596557',primary:'#42633D',onPrimary:'#FFFFFF',accent:'#A65A32',secondary:'#42633D',border:'#E0E4D6',error:'#B3261E',skeleton:'#E4E8DC'};
export const dark={background:'#0F172A',surface:'#1B2537',text:'#F8F1E4',muted:'#C4CBD6',primary:'#F2C36C',onPrimary:'#18202D',accent:'#F59E0B',secondary:'#85C69A',border:'#394459',error:'#FFB4AB',skeleton:'#303C50'};
export const presets={natural:light,warmEarth:{...light,background:'#FFF5E8',surface:'#FFFCF7',text:'#503326',muted:'#775B4C',primary:'#A44E2D',accent:'#BE9244',border:'#EAD8C2'},darkPremium:dark,peacefulBlue:{...light,background:'#EDF6FA',surface:'#FFFFFF',text:'#173C50',muted:'#496575',primary:'#176B88',accent:'#168B88',border:'#D1E5ED'},softLavender:{...light,background:'#F6F1FC',surface:'#FFFFFF',text:'#382C50',muted:'#655875',primary:'#7250A0',accent:'#A35F83',border:'#E5D9F0'},pureMinimal:{...light,background:'#F5F5F5',surface:'#FFFFFF',text:'#222222',muted:'#626262',primary:'#A54A22',accent:'#B65A30',border:'#E3E3E3'}};
export type Preset=keyof typeof presets;
export function useTheme(){const mode:Mode=useAppSelector(s=>s.preferences.mode);const system=useColorScheme();const key:Preset=mode==='dark'||mode==='darkPremium'||(mode==='system'&&system==='dark')?'darkPremium':mode in presets?mode as Preset:'natural';return {colors:presets[key],preset:key,isDark:key==='darkPremium',spacing,radius,typography};}
