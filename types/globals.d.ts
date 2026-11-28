// Lo que la app cuelga de window y las librerías que llegan por <script> (mapas y animaciones).
// Solo sirve para que TypeScript compruebe los js/*.js (npm run tipos, en tests/); no se despliega.
interface Window {
  curItin: () => any;
  moodtripUseLegs: (map: Record<string, number>, txt?: string) => void;
  moodtripUndo: () => void;
  _cloudUser: any;
  supabase: any;
  cloudPush: () => void;
  maplibregl: any;
  anime: any;
}
declare var anime: any;
declare var L: any;
declare var maplibregl: any;
