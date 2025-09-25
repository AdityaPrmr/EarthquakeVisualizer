// import React from "react";

// const InfoPopup = ({ dis, onClose }) => {
//   if (!dis) return null; // Don't render if false

//   return (
//     <div style={styles.overlay} onClick={onClose}>
//       <div style={styles.popup} onClick={(e) => e.stopPropagation()}>
//         <button style={styles.closeBtn} onClick={onClose}>✖</button>
        
//         <h2 style={styles.header}>Earthquake Map Guide</h2>
        
//         <div style={styles.section}>
//           <h3 style={styles.subHeader}>Circle Colors</h3>
//           <ul style={styles.list}>
//             <li><span style={{...styles.circle, backgroundColor: "green"}}></span> <strong>Green:</strong> Low magnitude / safe</li>
//             <li><span style={{...styles.circle, backgroundColor: "yellow"}}></span> <strong>Yellow:</strong> Moderate magnitude</li>
//             <li><span style={{...styles.circle, backgroundColor: "red"}}></span> <strong>Red:</strong> High magnitude / significant</li>
//           </ul>
//         </div>

//         <div style={styles.section}>
//           <h3 style={styles.subHeader}>Zoom Controls</h3>
//           <p>Dont use the keyboard use on-screen buttons to navigate:</p>
//           <ul style={styles.list}>
//             <li><kbd style={styles.kbd}>+</kbd> Zoom In</li>
//             <li><kbd style={styles.kbd}>-</kbd> Zoom Out</li>
//           </ul>
//         </div>

//       </div>
//     </div>
//   );
// };

// const styles = {
//   overlay: {
//     position: "fixed",
//     top: 0, left: 0,
//     width: "100%", height: "100%",
//     backgroundColor: "rgba(0,0,0,0.4)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     zIndex: 9999,
//   },
//   popup: {
//     backgroundColor: "#fff",
//     borderRadius: "10px",
//     padding: "20px",
//     minWidth: "350px",
//     maxWidth: "500px",
//     position: "relative",
//     boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
//     animation: "fadeIn 0.3s ease-in-out",
//     fontFamily: "Arial, sans-serif"
//   },
//   closeBtn: {
//     position: "absolute",
//     top: "10px",
//     right: "12px",
//     border: "none",
//     background: "transparent",
//     fontSize: "20px",
//     cursor: "pointer",
//     color: "#666"
//   },
//   header: {
//     marginTop: 0,
//     marginBottom: "10px",
//     textAlign: "center",
//     fontSize: "20px",
//     color: "#333",
//     borderBottom: "1px solid #ddd",
//     paddingBottom: "8px"
//   },
//   section: {
//     marginBottom: "15px"
//   },
//   subHeader: {
//     margin: "8px 0",
//     fontSize: "16px",
//     color: "#444"
//   },
//   list: {
//     listStyle: "none",
//     padding: 0,
//     margin: 0,
//     lineHeight: "1.6"
//   },
//   circle: {
//     display: "inline-block",
//     width: "14px",
//     height: "14px",
//     borderRadius: "50%",
//     marginRight: "8px",
//     verticalAlign: "middle"
//   },
//   kbd: {
//     backgroundColor: "#eee",
//     border: "1px solid #ccc",
//     borderRadius: "4px",
//     padding: "2px 6px",
//     fontSize: "14px",
//     fontFamily: "monospace"
//   }
// };

// export default InfoPopup;

import React from "react";

const InfoPopup = ({ dis, onClose }) => {
  if (!dis) return null; // Don't render if false

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.popup} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={onClose}>✖</button>
        
        <h2 style={styles.header}>Earthquake Map Guide</h2>
        
        <div style={styles.section}>
          <h3 style={styles.subHeader}>Circle Colors</h3>
          <ul style={styles.list}>
            <li><span style={{...styles.circle, backgroundColor: "green"}}></span> <strong>Green:</strong> Low magnitude / safe</li>
            <li><span style={{...styles.circle, backgroundColor: "yellow"}}></span> <strong>Yellow:</strong> Moderate magnitude</li>
            <li><span style={{...styles.circle, backgroundColor: "red"}}></span> <strong>Red:</strong> High magnitude / significant</li>
          </ul>
        </div>

        <div style={styles.section}>
          <h3 style={styles.subHeader}>Zoom Controls</h3>
          <p>Use on-screen buttons to navigate:</p>
          <ul style={styles.list}>
            <li><kbd style={styles.kbd}>+</kbd> Zoom In</li>
            <li><kbd style={styles.kbd}>-</kbd> Zoom Out</li>
          </ul>
        </div>

      </div>
    </div>
  );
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
    width: "100%",         // take full width on small screens
    maxWidth: "500px",     // limit width on larger screens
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
    fontSize: "18px",  // smaller for mobile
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
