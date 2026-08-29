import { Html } from "@react-three/drei"
import OxygenBar from "./OxygenBar"

export function SpaceClick(){
  return (
    <Html position={[0, 1, 0]} center>
      <div className="text-white font-extrabold text-2xl text-shadow-lg whitespace-nowrap animate-bounce">
        <span>CLICK SPACE</span>
      </div>
    </Html>
  )
}

export function OxygenShow(){
    return(
        <Html position={[0, 11, 0]} center>
          <OxygenBar />
        </Html>
    )
}