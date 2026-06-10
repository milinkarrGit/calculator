"use client"
import { useState } from "react"
export default function Home(){
    const[calcul , setCalcul] = useState("")
    

    function appuyer(valeur:String){
        setCalcul(calcul+valeur)
    }

    function calculer(){
        setCalcul(String( eval(calcul)))
    }

    function effacer(){
        setCalcul("")
    }

return (
  <main style={{
    backgroundColor: "black",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }}>
    
    <div style={{
      backgroundColor: "#111",
      borderRadius: "12px",
      padding: "20px",
      width: "400px",
      overflow: "hidden",
      wordBreak: "break-all"
    }}>

      
    <h1 style={{
      color: "white"
    }}>Calculator</h1>

      <div style={{
        backgroundColor: "#222",
        color: "white",
        fontSize: "32px",
        textAlign: "right",
        padding: "16px",
        borderRadius: "8px",
        marginBottom: "16px",
        minHeight: "60px"
      }}>
        {calcul || "0"}
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "8px"
      }}>
        <button onClick={effacer} style={{ gridColumn: "span 2", backgroundColor: "#ff4444", color: "white", padding: "16px", border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>C</button>
        <button onClick={() => appuyer("/")} style={{ backgroundColor: "#ff9500", color: "white", padding: "16px", border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>÷</button>
        <button onClick={() => appuyer("*")} style={{ backgroundColor: "#ff9500", color: "white", padding: "16px", border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>×</button>

        {["7","8","9"].map((n) => (
          <button key={n} onClick={() => appuyer(n)}
           style={{ backgroundColor: "#333", color: "white", padding: "16px",
             border: "none", borderRadius: "8px", fontSize: "18px", 
             cursor: "pointer" }}>{n}</button>
        ))}
        <button onClick={() => appuyer("-")} 
        style={{ backgroundColor: "#ff9500", color: "white", padding: "16px",
         border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>-</button>

        {["4","5","6"].map((n) => (
          <button key={n} onClick={() => appuyer(n)} 
          style={{ backgroundColor: "#333", color: "white", padding: "16px",
             border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>{n}</button>
        ))}
        <button onClick={() => appuyer("+")} 
        style={{ backgroundColor: "#ff9500", color: "white", padding: "16px",
         border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>+</button>

        {["1","2","3"].map((n) => (
          <button key={n} onClick={() => appuyer(n)}
         style={{ backgroundColor: "#333", color: "white", padding: "16px",
             border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>{n}</button>
        ))}
        <button onClick={calculer} 
        style={{ backgroundColor: "#30d158", color: "white", padding: "16px",
       border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>=</button>

        <button onClick={() => appuyer("0")} 
        style={{ gridColumn: "span 2", backgroundColor: "#333", color: "white", 
        padding: "16px", border: "none", borderRadius: "8px", fontSize: "18px",
         cursor: "pointer" }}>0</button>
         
        <button onClick={() => appuyer(".")} 
        style={{ backgroundColor: "#333", color: "white", 
        padding: "16px", border: "none", borderRadius: "8px", fontSize: "18px",
         cursor: "pointer" }}>.</button>

      </div>
     </div>
  </main>
)
}