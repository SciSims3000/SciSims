# Data sources

## Road network and mapped building geometry

© OpenStreetMap contributors. See https://www.openstreetmap.org/copyright and the Open Database Licence (ODbL 1.0): https://opendatacommons.org/licenses/odbl/1-0/

The embedded road/building snapshot is from 26/12/2026, with the centre at latitude -33.965, longitude 150.80111. The game converts the geometry to local metres for the approximate 5 × 5 km instructional map. The corresponding OSM-derived data is included in `data/osm-derived.json` and can also be exported using the game's Download map dataset control. Road widths, heights, signs, building details and access markers are approximate. Scenic infill and the additional roadside vegetation are illustrative, not mapped.

## Terrain

Mapzen Terrain Tiles, Terrarium z13, resampled to a local 201 × 201 grid at 25 m intervals. Source: https://registry.opendata.aws/terrain-tiles/
Original attribution notes: https://github.com/tilezen/joerd/blob/master/docs/attribution.md
Australia terrain data © Commonwealth of Australia (Geoscience Australia) 2017. Tiles accessed 26/12/2026. See `data/terrain-elevation.json` for the corresponding embedded elevation grid.

The game has its own procedural renderer and illustrative scenes; it uses no Google Maps images or live map services.
