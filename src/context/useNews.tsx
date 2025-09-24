import { NewsContext } from "./NewsContext"
import { useContext } from "react"

export default function useNews() {
  const context = useContext(NewsContext);

  if(!context) {
    throw new Error("useNews must be used within a NewsProvider")
  }

  return context
}
