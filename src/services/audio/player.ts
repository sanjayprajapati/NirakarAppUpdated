import TrackPlayer,{Capability,AppKilledPlaybackBehavior,Event} from 'react-native-track-player';
let setup:Promise<void>|undefined;
export function ensurePlayer(){if(!setup)setup=(async()=>{await TrackPlayer.setupPlayer();await TrackPlayer.updateOptions({android:{appKilledPlaybackBehavior:AppKilledPlaybackBehavior.StopPlaybackAndRemoveNotification},capabilities:[Capability.Play,Capability.Pause,Capability.Stop,Capability.SeekTo],compactCapabilities:[Capability.Play,Capability.Pause]});})().catch(e=>{setup=undefined;throw e;});return setup;}
let pending=Promise.resolve();
export function playAudio(url:string,title:string){const task=pending.then(async()=>{await ensurePlayer();await TrackPlayer.reset();await TrackPlayer.add({id:url,url,title,artist:'Nirakar Satguru'});await TrackPlayer.play();});pending=task.catch(()=>{});return task;}
export async function playbackService(){TrackPlayer.addEventListener(Event.RemotePlay,()=>TrackPlayer.play());TrackPlayer.addEventListener(Event.RemotePause,()=>TrackPlayer.pause());TrackPlayer.addEventListener(Event.RemoteStop,()=>TrackPlayer.reset());TrackPlayer.addEventListener(Event.RemoteSeek,e=>TrackPlayer.seekTo(e.position));}
