import { setWorkerUrl } from "maplibre-gl";

// Since v6, MapLibre can't locate its worker by itself once bundled: without this, the maps stay blank.
// Must be imported (for its side effect) by every component rendering a map.
setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString());
