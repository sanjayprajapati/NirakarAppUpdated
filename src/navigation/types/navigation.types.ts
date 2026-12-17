import type {NavigatorScreenParams} from '@react-navigation/native';
import type {MenuName} from '../config/menuConfig';
export type TabName = 'Home'|'Satsang'|'Sahitya'|'Reflections'|'Profile';
export type MainTabParams = Record<TabName, undefined>;
export type RootParams = {Main: NavigatorScreenParams<MainTabParams> | undefined} & Record<Exclude<MenuName, TabName>, undefined>;
