import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
const MapDisplay = ({ data }) => {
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
    return (_jsx(_Fragment, { children: _jsxs(MapContainer, { center: [0, 0], zoom: 2, minZoom: 2, style: { height: '100vh', width: '100%' }, maxBounds: [[-90, -180], [90, 180]], scrollWheelZoom: false, maxBoundsViscosity: 1.0, worldCopyJump: false, children: [_jsx(TileLayer, { attribution: '\u00A9 <a href="https://www.openstreetmap.org/">OpenStreetMap</a>', url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" }), data.map((x, index) => {
                    const coords = x.geometry.coordinates; // [lng, lat, depth]
                    return (_jsxs(Marker, { position: [coords[1], coords[0]], children: [_jsx(Popup, { children: _jsxs("div", { className: "bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto", children: [_jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Magnitude:" }), " ", x.properties.mag] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Place:" }), " ", x.properties.place] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Time:" }), " ", new Date(x.properties.time).toLocaleString()] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Updated:" }), " ", new Date(x.properties.updated).toLocaleString()] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Timezone:" }), " ", x.properties.tz ?? 'N/A'] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "URL:" }), " ", _jsx("a", { href: x.properties.url, target: "_blank", className: "text-blue-600 underline", children: "Click here" })] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Detail:" }), " ", _jsx("a", { href: x.properties.detail, target: "_blank", className: "text-blue-600 underline", children: "Click here" })] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Felt:" }), " ", x.properties.felt ?? 'N/A'] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "CDI:" }), " ", x.properties.cdi ?? 'N/A'] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "MMI:" }), " ", x.properties.mmi ?? 'N/A'] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Alert:" }), " ", x.properties.alert ?? 'N/A'] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Status:" }), " ", x.properties.status] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Tsunami:" }), " ", x.properties.tsunami] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Significance:" }), " ", x.properties.sig] })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-3", children: [_jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Net / Code / ID:" }), " ", x.properties.net, " / ", x.properties.code, " / ", x.properties.id] }), _jsxs("div", { children: [_jsx("span", { className: "font-semibold", children: "Mag Type:" }), " ", x.properties.magType] })] }), _jsxs("div", { className: "mb-3", children: [_jsx("span", { className: "font-semibold", children: "Title:" }), " ", x.properties.title] })] }) }), _jsx(Circle, { center: [coords[1], coords[0]], radius: coords[2] * 1000, pathOptions: {
                                    color: x.properties.mag >= 6 ? "red" :
                                        x.properties.mag >= 5 ? "orange" :
                                            x.properties.mag >= 4 ? "yellow" :
                                                "green",
                                    fillColor: x.properties.mag >= 6 ? "red" :
                                        x.properties.mag >= 5 ? "orange" :
                                            x.properties.mag >= 4 ? "yellow" :
                                                "green",
                                    fillOpacity: 0.3
                                } })] }, index));
                })] }) }));
};
export default MapDisplay;
