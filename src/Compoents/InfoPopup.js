import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const InfoPopup = ({ dis, onClose }) => {
    if (!dis)
        return null; // Don't render if false
    return (_jsx("div", { style: styles.overlay, onClick: onClose, children: _jsxs("div", { style: styles.popup, onClick: (e) => e.stopPropagation(), children: [_jsx("button", { style: styles.closeBtn, onClick: onClose, children: "\u2716" }), _jsx("h2", { style: styles.header, children: "Earthquake Map Guide" }), _jsxs("div", { style: styles.section, children: [_jsx("h3", { style: styles.subHeader, children: "Circle Colors" }), _jsxs("ul", { style: styles.list, children: [_jsxs("li", { children: [_jsx("span", { style: { ...styles.circle, backgroundColor: "green" } }), " ", _jsx("strong", { children: "Green:" }), " Low magnitude / safe"] }), _jsxs("li", { children: [_jsx("span", { style: { ...styles.circle, backgroundColor: "yellow" } }), " ", _jsx("strong", { children: "Yellow:" }), " Moderate magnitude"] }), _jsxs("li", { children: [_jsx("span", { style: { ...styles.circle, backgroundColor: "red" } }), " ", _jsx("strong", { children: "Red:" }), " High magnitude / significant"] })] })] }), _jsxs("div", { style: styles.section, children: [_jsx("h3", { style: styles.subHeader, children: "Zoom Controls" }), _jsx("p", { children: "Use on-screen buttons to navigate:" }), _jsxs("ul", { style: styles.list, children: [_jsxs("li", { children: [_jsx("kbd", { style: styles.kbd, children: "+" }), " Zoom In"] }), _jsxs("li", { children: [_jsx("kbd", { style: styles.kbd, children: "-" }), " Zoom Out"] })] })] })] }) }));
};
const styles = {
    overlay: {
        position: "fixed",
        top: 0, left: 0,
        width: "100%", height: "100%",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        padding: "10px", // ensures spacing on small screens
        boxSizing: "border-box"
    },
    popup: {
        backgroundColor: "#fff",
        borderRadius: "10px",
        padding: "16px",
        width: "100%", // take full width on small screens
        maxWidth: "500px", // limit width on larger screens
        position: "relative",
        boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
        animation: "fadeIn 0.3s ease-in-out",
        fontFamily: "Arial, sans-serif",
        boxSizing: "border-box"
    },
    closeBtn: {
        position: "absolute",
        top: "10px",
        right: "12px",
        border: "none",
        background: "transparent",
        fontSize: "20px",
        cursor: "pointer",
        color: "#666"
    },
    header: {
        marginTop: 0,
        marginBottom: "10px",
        textAlign: "center",
        fontSize: "18px", // smaller for mobile
        color: "#333",
        borderBottom: "1px solid #ddd",
        paddingBottom: "8px"
    },
    section: {
        marginBottom: "15px"
    },
    subHeader: {
        margin: "8px 0",
        fontSize: "15px",
        color: "#444"
    },
    list: {
        listStyle: "none",
        padding: 0,
        margin: 0,
        lineHeight: "1.6",
        fontSize: "14px"
    },
    circle: {
        display: "inline-block",
        width: "14px",
        height: "14px",
        borderRadius: "50%",
        marginRight: "8px",
        verticalAlign: "middle"
    },
    kbd: {
        backgroundColor: "#eee",
        border: "1px solid #ccc",
        borderRadius: "4px",
        padding: "2px 6px",
        fontSize: "14px",
        fontFamily: "monospace"
    }
};
export default InfoPopup;
