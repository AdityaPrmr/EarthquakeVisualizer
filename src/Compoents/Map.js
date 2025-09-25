import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import axios from "axios";
import { useEffect, useState } from "react";
import MapDisplay from "./MapDisplay";
import InfoPopup from "./InfoPopup";
const Map = () => {
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    const [mapData, setMapData] = useState([]);
    const [filteredData, setFilteredData] = useState(null);
    const [trigger, setTrigger] = useState(false);
    const [filters, setFilters] = useState({
        magMin: 0,
        magMax: 10,
        depth: -1,
        sigMin: 0,
        sigMax: 2000,
        Tsunami: 2,
        time: "Always",
    });
    const [popupDisplay, setPopupDisplay] = useState(true);
    // all mangment fun 
    const handleMagMinChange = (e) => {
        const value = parseFloat(e.target.value) || 0;
        if (value <= 10 && value >= 0) {
            setFilters((prev) => ({
                ...prev,
                magMin: value,
                magMax: value > prev.magMax ? value : prev.magMax, // ensure Max >= Min
            }));
        }
        else {
            setFilters((prev) => ({
                ...prev,
                magMin: 0,
            }));
        }
    };
    const handleMagMaxChange = (e) => {
        const value = parseFloat(e.target.value) || filters.magMin;
        if (value <= 10 && value >= 0) {
            setFilters((prev) => ({
                ...prev,
                magMax: value >= prev.magMin ? value : prev.magMin, // never less than Min
            }));
        }
        else {
            setFilters((prev) => ({
                ...prev,
                magMax: 10,
            }));
        }
    };
    const handleDepthChange = (e) => {
        const value = parseInt(e.target.value);
        setFilters((prev) => ({ ...prev, depth: value }));
    };
    const handelTsunamiChange = (e) => {
        const value = parseFloat(e.target.value);
        setFilters((prev) => ({ ...prev, Tsunami: value }));
    };
    function handelTimeChange(e) {
        const value = e.target.value || "Always";
        setFilters((prev) => ({ ...prev, time: value }));
    }
    const handleSigMinChange = (e) => {
        const value = parseFloat(e.target.value) || 0;
        if (value <= 2000 && value >= 0) {
            setFilters((prev) => ({
                ...prev,
                sigMin: value,
                sigMax: value > prev.sigMax ? value : prev.sigMax, // ensure Max >= Min
            }));
        }
        else {
            setFilters((prev) => ({
                ...prev,
                sigMin: 0,
            }));
        }
    };
    const handleSigMaxChange = (e) => {
        const value = parseFloat(e.target.value) || filters.sigMin;
        if (value <= 2000 && value >= 0) {
            setFilters((prev) => ({
                ...prev,
                sigMax: value >= prev.sigMin ? value : prev.sigMin, // never less than Min
            }));
        }
        else {
            setFilters((prev) => ({
                ...prev,
                sigMax: 2000,
            }));
        }
    };
    const handelFilterApply = async () => {
        let tempData = [];
        if (mapData) {
            const now = new Date();
            let date;
            switch (filters.time) {
                case "Past Hour":
                    date = new Date(now.getTime() - 1 * 60 * 60 * 1000);
                    break;
                case "Past Day":
                    date = new Date(now.getTime() - 24 * 60 * 60 * 1000);
                    break;
                case "Past Week":
                    date = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    break;
                case "Past Month":
                    date = new Date();
                    date.setMonth(now.getMonth() - 1);
                    break;
                case "Past Year":
                    date = new Date();
                    date.setFullYear(now.getFullYear() - 1);
                    break;
                default:
                    date = now;
            }
            for (let i = 0; i < mapData.length; i++) {
                if (filters.Tsunami != 2) {
                    if (filters.Tsunami === 0 && mapData[i].properties.tsunami !== 0)
                        continue;
                    if (filters.Tsunami === 1 && mapData[i].properties.tsunami !== 1)
                        continue;
                }
                if (mapData[i].properties.mag < filters.magMin || mapData[i].properties.mag > filters.magMax)
                    continue;
                if (filters.depth !== -1) {
                    const depth = mapData[i].geometry.coordinates[2];
                    if (Math.abs(depth - filters.depth) > 5)
                        continue;
                }
                if (mapData[i].properties.sig < filters.sigMin || mapData[i].properties.sig > filters.sigMax)
                    continue;
                if (filters.time != "Always") {
                    if (new Date(mapData[i].properties.time) < date)
                        continue;
                }
                tempData.push(mapData[i]);
            }
            setFilteredData(tempData);
        }
    };
    const handelResetApply = () => {
        setFilteredData(null);
        setFilters({
            magMin: 0,
            magMax: 10,
            depth: -1,
            sigMin: 0,
            sigMax: 2000,
            Tsunami: 2,
            time: "Always",
        });
    };
    // fetch data at page load
    useEffect(() => {
        try {
            const getData = async () => {
                const res = await axios.get("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson");
                if (res.status == 200) {
                    setMapData(res.data.features);
                }
                else {
                    // wait for 3 sec and then retry it
                    console.log(res);
                    await sleep(3000);
                    getData();
                }
            };
            getData();
        }
        catch (error) {
            console.log(error);
        }
    }, [trigger]);
    return (_jsxs(_Fragment, { children: [_jsx(InfoPopup, { dis: popupDisplay, onClose: () => setPopupDisplay(false) }), _jsxs("div", { style: { display: 'flex', height: '100vh' }, children: [_jsxs("div", { className: "sidebar", children: [_jsx("button", { onClick: () => setTrigger(prev => !prev), className: "bg-blue-500 text-white font-semibold rounded-lg shadow-md transition-transform transition-colors duration-200 cursor-pointer mt-1 px-3 py-1 text-xs hover:bg-blue-700 active:scale-95 md:px-6 md:py-2 md:text-base", children: "Refresh Data" }), _jsx("h3", { className: "text-center text-gray-800", children: "Filters" }), _jsxs("div", { className: "border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4", children: [_jsxs("label", { className: "flex flex-col text-gray-700 text-sm mb-2", children: ["Magnitude Min:", _jsx("input", { type: "number", min: 0, max: 10, step: 0.1, value: filters.magMin, onChange: handleMagMinChange, className: "mt-1 p-2 border border-gray-300 rounded-md" })] }), _jsxs("label", { className: "flex flex-col text-gray-700 text-sm", children: ["Magnitude Max:", _jsx("input", { type: "number", min: 0, max: 10, step: 0.1, value: filters.magMax, onChange: handleMagMaxChange, className: "mt-1 p-2 border border-gray-300 rounded-md" })] })] }), _jsx("div", { className: "border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4", children: _jsxs("label", { className: "flex flex-col text-gray-700 text-sm", children: ["Depth Range (km): ", filters.depth !== -1 ? filters.depth : 0, " km", _jsx("input", { type: "range", min: 0, max: 700, step: 10, value: filters.depth ?? 0, onChange: handleDepthChange, className: "mt-2 h-2 bg-gray-300 rounded-full accent-blue-500" })] }) }), _jsx("div", { className: "border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4", children: _jsxs("label", { className: "flex flex-col text-gray-700 text-sm", children: ["Time Range:", _jsxs("select", { value: filters.time, onChange: handelTimeChange, className: "mt-1 p-2 border border-gray-300 rounded-md", children: [_jsx("option", { value: "Past Hour", children: "Past Hour" }), _jsx("option", { value: "Past Day", children: "Past Day" }), _jsx("option", { value: "Past Week", children: "Past Week" }), _jsx("option", { value: "Past Month", children: "Past Month" }), _jsx("option", { value: "Past Year", children: "Past Year" }), _jsx("option", { value: "Always", children: "Always" })] })] }) }), _jsxs("div", { className: "border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4", children: [_jsxs("label", { className: "flex flex-col text-gray-700 text-sm mb-2", children: ["Select Tsunami Alerts Type", _jsxs("select", { value: filters.Tsunami, onChange: handelTsunamiChange, className: "mt-1 p-2 border border-gray-300 rounded-md", children: [_jsx("option", { value: "1", children: "Yes" }), _jsx("option", { value: "0", children: "No" }), _jsx("option", { value: "2", children: "Both" })] })] }), _jsxs("label", { className: "flex flex-col text-gray-700 text-sm mb-2", children: ["Significance Min:", _jsx("input", { type: "number", min: 0, max: 2000, step: 10, value: filters.sigMin, onChange: handleSigMinChange, className: "mt-1 p-2 border border-gray-300 rounded-md" })] }), _jsxs("label", { className: "flex flex-col text-gray-700 text-sm", children: ["Significance Max:", _jsx("input", { type: "number", min: 0, max: 2000, step: 10, value: filters.sigMax, onChange: handleSigMaxChange, className: "mt-1 p-2 border border-gray-300 rounded-md" })] })] }), _jsxs("div", { className: "flex flex-col gap-2", children: [_jsx("button", { onClick: handelFilterApply, className: "bg-blue-500 text-white font-semibold rounded-md px-4 py-2 hover:bg-blue-600 transition-colors", children: "Apply" }), _jsx("button", { onClick: handelResetApply, className: "bg-red-500 text-white font-semibold rounded-md px-4 py-2 hover:bg-red-600 transition-colors", children: "Reset Filters" })] })] }), _jsx("div", { className: "flex-1 m-[2vh_0_0_0] border border-gray-300 rounded-lg flex flex-col overflow-hidden shadow-md md:m-[2vh_1vw_0_1vw]", children: mapData != null ? _jsx(MapDisplay, { data: filteredData == null ? mapData : filteredData }) :
                            (_jsx("div", { className: "loading-container", children: _jsx("div", { className: "loader" }) })) })] })] }));
};
export default Map;
