import React from 'react'

function SkelatonComp() {
  return (
    <div style={{ display: "flex", flexDirection: "column", marginTop: "15px" }}>
    <div
      style={{
        width: "100%",
        height: "400px",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        marginBottom: "15px",
      }}
    ></div>
    <div
      style={{
        height: "20px",
        width: "60%",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        marginBottom: "10px",
      }}
    ></div>
    <div
      style={{
        height: "15px",
        width: "40%",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        marginBottom: "10px",
      }}
    ></div>
    <div
      style={{
        height: "15px",
        width: "80%",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
      }}
    ></div>
  </div>
  )
}

export default SkelatonComp