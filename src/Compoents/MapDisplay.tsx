// import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';

// interface Geometry {
//   type: string; // "Point"
//   coordinates: [number, number, number]; // [lng, lat, depth]
// }

// interface Properties {
//   mag: number;
//   place: string;
//   time: number;
//   updated: number;
//   tz: number | null;
//   url: string;
//   detail: string;
//   felt: number | null;
//   cdi: number | null;
//   mmi: number | null;
//   alert: string | null;
//   status: string;
//   tsunami: number;
//   sig: number;
//   net: string;
//   code: string;
//   ids: string;
//   sources: string;
//   types: string;
//   nst: number;
//   dmin: number;
//   rms: number;
//   gap: number;
//   magType: string;
//   type: string;
//   title: string;
// }

// export interface MapItem {
//   type: string; // "Feature"
//   properties: Properties;
//   geometry: Geometry;
//   id: string;
// }

// interface MapDisplayProps {
//   data: MapItem[]; 
// }

// const MapDisplay: React.FC<MapDisplayProps> = ({ data }) => {
   
//     const options = {
//         timeZone: 'Asia/Kolkata', // IST timezone
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit',
//         second: '2-digit',
//         hour12: true
//         };


//     return(<>
//         <MapContainer center={[0,0]} zoom={2} minZoom={2} style={{ height: '100vh', width: '100%' }} maxBounds={[[-90, -180], [90, 180]]} scrollWheelZoom={false} maxBoundsViscosity={1.0} worldCopyJump={false}>
//             <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
//             {data.map((x, index) => {
//                     const coords = x.geometry.coordinates; // [lng, lat, depth]
//                     return (
//                     <Marker key={index} position={[coords[1], coords[0]]}>
//                         <Popup>
//                             <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
//                               {/* Row 1 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">Magnitude:</span> {x.properties.mag}
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">Place:</span> {x.properties.place}
//                                 </div>
//                               </div>

//                               {/* Row 2 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">Time:</span> {new Date(x.properties.time).toLocaleString()}
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">Updated:</span> {new Date(x.properties.updated).toLocaleString()}
//                                 </div>
//                               </div>

//                               {/* Row 3 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">Timezone:</span> {x.properties.tz ?? 'N/A'}
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">URL:</span> <a href={x.properties.url} target="_blank" className="text-blue-600 underline">Click here</a>
//                                 </div>
//                               </div>

//                               {/* Row 4 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">Detail:</span> <a href={x.properties.detail} target="_blank" className="text-blue-600 underline">Click here</a>
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">Felt:</span> {x.properties.felt ?? 'N/A'}
//                                 </div>
//                               </div>

//                               {/* Row 5 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">CDI:</span> {x.properties.cdi ?? 'N/A'}
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">MMI:</span> {x.properties.mmi ?? 'N/A'}
//                                 </div>
//                               </div>

//                               {/* Row 6 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">Alert:</span> {x.properties.alert ?? 'N/A'}
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">Status:</span> {x.properties.status}
//                                 </div>
//                               </div>

//                               {/* Row 7 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">Tsunami:</span> {x.properties.tsunami}
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">Significance:</span> {x.properties.sig}
//                                 </div>
//                               </div>

//                               {/* Row 8 */}
//                               <div className="grid grid-cols-2 gap-4 mb-3">
//                                 <div>
//                                   <span className="font-semibold">Net / Code / ID:</span> {x.properties.net} / {x.properties.code} / {x.properties.id}
//                                 </div>
//                                 <div>
//                                   <span className="font-semibold">Mag Type:</span> {x.properties.magType}
//                                 </div>
//                               </div>

//                               {/* Row 9 - Full Width */}
//                               <div className="mb-3">
//                                 <span className="font-semibold">Title:</span> {x.properties.title}
//                               </div>
//                             </div>
//                             </Popup>
//                             <Circle
//                                 center={[coords[1], coords[0]]}
//                                 radius={coords[2] * 1000} // depth in km → meters
//                                 pathOptions={{
//                                 color: x.properties.mag >= 6 ? "red" : 
//                                         x.properties.mag >= 5 ? "orange" : 
//                                         x.properties.mag >= 4 ? "yellow" : 
//                                         "green",
//                                 fillColor: x.properties.mag >= 6 ? "red" : 
//                                             x.properties.mag >= 5 ? "orange" : 
//                                             x.properties.mag >= 4 ? "yellow" : 
//                                             "green",
//                                 fillOpacity: 0.3
//                                 }}
//                             />
//                     </Marker>
//                     );
//                 })}
//         </MapContainer>
//     </>)
// };

// export default MapDisplay;

import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';

interface Geometry {
  type: string; // "Point"
  coordinates: [number, number, number]; // [lng, lat, depth]
}

interface Properties {
  mag: number;
  place: string;
  time: number;
  updated: number;
  tz: number | null;
  url: string;
  detail: string;
  felt: number | null;
  cdi: number | null;
  mmi: number | null;
  alert: string | null;
  status: string;
  tsunami: number;
  sig: number;
  net: string;
  code: string;
  ids: string;
  sources: string;
  types: string;
  nst: number;
  dmin: number;
  rms: number;
  gap: number;
  magType: string;
  type: string;
  title: string;
}

export interface MapItem {
  type: string; // "Feature"
  properties: Properties;
  geometry: Geometry;
  id: string;
}

interface MapDisplayProps {
  data: MapItem[]; 
}

const MapDisplay: React.FC<MapDisplayProps> = ({ data }) => {
   
    const options = {
        timeZone: 'Asia/Kolkata', // IST timezone
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
        };


    return(<>
        <MapContainer center={[0,0]} zoom={2} minZoom={2} style={{ height: '100vh', width: '100%' }} maxBounds={[[-90, -180], [90, 180]]} scrollWheelZoom={false} maxBoundsViscosity={1.0} worldCopyJump={false}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
            {data.map((x, index) => {
                    const coords = x.geometry.coordinates; // [lng, lat, depth]
                    return (
                    <Marker key={index} position={[coords[1], coords[0]]}>
                        <Popup>
                            <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
                              {/* Row 1 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">Magnitude:</span> {x.properties.mag}
                                </div>
                                <div>
                                  <span className="font-semibold">Place:</span> {x.properties.place}
                                </div>
                              </div>

                              {/* Row 2 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">Time:</span> {new Date(x.properties.time).toLocaleString()}
                                </div>
                                <div>
                                  <span className="font-semibold">Updated:</span> {new Date(x.properties.updated).toLocaleString()}
                                </div>
                              </div>

                              {/* Row 3 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">Timezone:</span> {x.properties.tz ?? 'N/A'}
                                </div>
                                <div>
                                  <span className="font-semibold">URL:</span> <a href={x.properties.url} target="_blank" className="text-blue-600 underline">Click here</a>
                                </div>
                              </div>

                              {/* Row 4 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">Detail:</span> <a href={x.properties.detail} target="_blank" className="text-blue-600 underline">Click here</a>
                                </div>
                                <div>
                                  <span className="font-semibold">Felt:</span> {x.properties.felt ?? 'N/A'}
                                </div>
                              </div>

                              {/* Row 5 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">CDI:</span> {x.properties.cdi ?? 'N/A'}
                                </div>
                                <div>
                                  <span className="font-semibold">MMI:</span> {x.properties.mmi ?? 'N/A'}
                                </div>
                              </div>

                              {/* Row 6 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">Alert:</span> {x.properties.alert ?? 'N/A'}
                                </div>
                                <div>
                                  <span className="font-semibold">Status:</span> {x.properties.status}
                                </div>
                              </div>

                              {/* Row 7 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">Tsunami:</span> {x.properties.tsunami}
                                </div>
                                <div>
                                  <span className="font-semibold">Significance:</span> {x.properties.sig}
                                </div>
                              </div>

                              {/* Row 8 */}
                              <div className="grid grid-cols-2 gap-4 mb-3">
                                <div>
                                  <span className="font-semibold">Net / Code / ID:</span> {x.properties.net} / {x.properties.code} / {x.properties.id}
                                </div>
                                <div>
                                  <span className="font-semibold">Mag Type:</span> {x.properties.magType}
                                </div>
                              </div>

                              {/* Row 9 - Full Width */}
                              <div className="mb-3">
                                <span className="font-semibold">Title:</span> {x.properties.title}
                              </div>
                            </div>
                            </Popup>
                            <Circle
                                center={[coords[1], coords[0]]}
                                radius={coords[2] * 1000} // depth in km → meters
                                pathOptions={{
                                color: x.properties.mag >= 6 ? "red" : 
                                        x.properties.mag >= 5 ? "orange" : 
                                        x.properties.mag >= 4 ? "yellow" : 
                                        "green",
                                fillColor: x.properties.mag >= 6 ? "red" : 
                                            x.properties.mag >= 5 ? "orange" : 
                                            x.properties.mag >= 4 ? "yellow" : 
                                            "green",
                                fillOpacity: 0.3
                                }}
                            />
                    </Marker>
                    );
                })}
        </MapContainer>
    </>)
};

export default MapDisplay;