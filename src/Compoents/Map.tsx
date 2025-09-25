import axios from "axios";
import { useEffect,useState } from "react";
import MapDisplay from "./MapDisplay";
import InfoPopup from "./InfoPopup";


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

const Map = ()=>{
    
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    const [mapData,setMapData] = useState<MapItem[]>([]); 
    const [filteredData,setFilteredData] = useState<MapItem[] | null>(null);
    const [trigger,setTrigger] = useState(false);
    const [filters, setFilters] = useState({
        magMin: 0,
        magMax: 10,
        depth: -1,
        sigMin: 0,
        sigMax: 2000,
        Tsunami:2,
        time: "Always",
    });
    const [popupDisplay,setPopupDisplay] = useState(true);


    // all mangment fun 
    const handleMagMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value) || 0;
        if(value <= 10 && value >=0)
        {
            setFilters((prev) => ({
            ...prev,
            magMin: value,
            magMax: value > prev.magMax ? value : prev.magMax, // ensure Max >= Min
            }));
        }
        else
        {
            setFilters((prev) => ({
            ...prev,
            magMin: 0,
            }));
        }
    };

    const handleMagMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value) || filters.magMin;
        if(value <= 10 && value >=0)
        {
            setFilters((prev) => ({
            ...prev,
            magMax: value >= prev.magMin ? value : prev.magMin, // never less than Min
            }));
        }
        else
        {
            setFilters((prev) => ({
            ...prev,
            magMax: 10,
            }));
        }
    };

    const handleDepthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value);
        setFilters((prev) => ({ ...prev, depth: value }));
    };

    const handelTsunamiChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        const value = parseFloat(e.target.value);
        setFilters((prev) => ({ ...prev, Tsunami: value }));
    }

    function handelTimeChange(e: React.ChangeEvent<HTMLSelectElement>): void {
        const value = e.target.value || "Always";
        setFilters((prev)=>({...prev, time:value}));
    }

    const handleSigMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value) || 0;
        if(value <= 2000 && value >=0)
        {
            setFilters((prev) => ({
            ...prev,
            sigMin: value,
            sigMax: value > prev.sigMax ? value : prev.sigMax, // ensure Max >= Min
            }));
        }
        else
        {
            setFilters((prev) => ({
            ...prev,
            sigMin: 0,
            }));
        }
    };

    const handleSigMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseFloat(e.target.value) || filters.sigMin;
        if(value <= 2000 && value >=0)
        {
            setFilters((prev) => ({
            ...prev,
            sigMax: value >= prev.sigMin ? value : prev.sigMin, // never less than Min
            }));
        }
        else
        {
            setFilters((prev) => ({
            ...prev,
            sigMax: 2000,
            }));
        }
    };

    const handelFilterApply = async ()=>{
        let tempData: MapItem[] = [];
        if(mapData)
        {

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
        for(let i=0;i < mapData.length;i++)
        {
            if(filters.Tsunami != 2)
            {
                if (filters.Tsunami === 0 && mapData[i].properties.tsunami !== 0) continue;
                if (filters.Tsunami === 1 && mapData[i].properties.tsunami !== 1) continue;
            }
            if (mapData[i].properties.mag < filters.magMin || mapData[i].properties.mag > filters.magMax) continue;
            if (filters.depth !== -1) {
                const depth = mapData[i].geometry.coordinates[2];
                if (Math.abs(depth - filters.depth) > 5) continue;
            }
            if (mapData[i].properties.sig < filters.sigMin || mapData[i].properties.sig > filters.sigMax) continue;
            if(filters.time != "Always")
            {
                if(new Date(mapData[i].properties.time) < date) continue;
            }
            tempData.push(mapData[i]);
        }
        setFilteredData(tempData);
    }
    };

    const handelResetApply = ()=>{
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
    useEffect(()=>{
        try
        {
            const getData = async()=>{
                const res =  await axios.get("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson");
                if(res.status == 200)
                {
                    setMapData(res.data.features);
                }
                else
                {
                    // wait for 3 sec and then retry it
                    console.log(res);
                    await sleep(3000);
                    getData();
                }
            };
            getData();
        }
        catch(error)
        {
            console.log(error);
        }
    },[trigger]);


    return(<>
        <InfoPopup dis={popupDisplay} onClose={() => setPopupDisplay(false)} />
        <div style={{ display: 'flex', height: '100vh' }}>
            <div className="sidebar">
                <button
                    onClick={() => setTrigger(prev => !prev)}
                    className="bg-blue-500 text-white font-semibold rounded-lg shadow-md transition-transform transition-colors duration-200 cursor-pointer mt-1 px-3 py-1 text-xs hover:bg-blue-700 active:scale-95 md:px-6 md:py-2 md:text-base"
                    >Refresh Data
                    </button>
                {/* <h3 style={{ marginTop: 0, marginBottom: 0 }}>Filters</h3> */}
                <h3 className="text-center text-gray-800">Filters</h3>
           {/* Magnitude Filter */}
            <div className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4">
            <label className="flex flex-col text-gray-700 text-sm mb-2">
                Magnitude Min:
                <input
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={filters.magMin}
                onChange={handleMagMinChange}
                className="mt-1 p-2 border border-gray-300 rounded-md"
                />
            </label>
            <label className="flex flex-col text-gray-700 text-sm">
                Magnitude Max:
                <input
                type="number"
                min={0}
                max={10}
                step={0.1}
                value={filters.magMax}
                onChange={handleMagMaxChange}
                className="mt-1 p-2 border border-gray-300 rounded-md"
                />
            </label>
            </div>

            {/* Depth Filter */}
            <div className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4">
            <label className="flex flex-col text-gray-700 text-sm">
                Depth Range (km): {filters.depth !== -1 ? filters.depth : 0} km
                <input
                type="range"
                min={0}
                max={700}
                step={10}
                value={filters.depth ?? 0}
                onChange={handleDepthChange}
                className="mt-2 h-2 bg-gray-300 rounded-full accent-blue-500"
                />
            </label>
            </div>

            {/* Time Range Filter */}
            <div className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4">
            <label className="flex flex-col text-gray-700 text-sm">
                Time Range:
                <select
                value={filters.time}
                onChange={handelTimeChange}
                className="mt-1 p-2 border border-gray-300 rounded-md"
                >
                <option value="Past Hour">Past Hour</option>
                <option value="Past Day">Past Day</option>
                <option value="Past Week">Past Week</option>
                <option value="Past Month">Past Month</option>
                <option value="Past Year">Past Year</option>
                <option value="Always">Always</option>
                </select>
            </label>
            </div>

            {/* Alert / Significance */}
            <div className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm mb-4">
            <label className="flex flex-col text-gray-700 text-sm mb-2">
                Select Tsunami Alerts Type
                <select
                value={filters.Tsunami}
                onChange={handelTsunamiChange}
                className="mt-1 p-2 border border-gray-300 rounded-md"
                >
                <option value="1">Yes</option>
                <option value="0">No</option>
                <option value="2">Both</option>
                </select>
            </label>

            <label className="flex flex-col text-gray-700 text-sm mb-2">
                Significance Min:
                <input
                type="number"
                min={0}
                max={2000}
                step={10}
                value={filters.sigMin}
                onChange={handleSigMinChange}
                className="mt-1 p-2 border border-gray-300 rounded-md"
                />
            </label>
            <label className="flex flex-col text-gray-700 text-sm">
                Significance Max:
                <input
                type="number"
                min={0}
                max={2000}
                step={10}
                value={filters.sigMax}
                onChange={handleSigMaxChange}
                className="mt-1 p-2 border border-gray-300 rounded-md"
                />
            </label>
            </div>

            {/* Apply & Reset Buttons */}
            <div className="flex flex-col gap-2">
            <button
                onClick={handelFilterApply}
                className="bg-blue-500 text-white font-semibold rounded-md px-4 py-2 hover:bg-blue-600 transition-colors"
            >
                Apply
            </button>
            <button
                onClick={handelResetApply}
                className="bg-red-500 text-white font-semibold rounded-md px-4 py-2 hover:bg-red-600 transition-colors"
            >
                Reset Filters
            </button>
            </div>

           </div> 

            <div className="flex-1 m-[2vh_0_0_0] border border-gray-300 rounded-lg flex flex-col overflow-hidden shadow-md md:m-[2vh_1vw_0_1vw]">
                {mapData != null ?  <MapDisplay data={filteredData == null? mapData : filteredData} />  :
                (<div className="loading-container">
                    <div className="loader"></div>
                </div>)}
            </div>
        </div>


    </>)
};

export default Map;