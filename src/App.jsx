 
import { useEffect, useState } from "react"; 
import DataList from "./components/DataList"; 
import Loader from "./components/Loader"; 
 
function App() { 
  const [colors, setColors] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 
 
  useEffect(() => { 
    fetch("https://www.csscolorsapi.com/api/colors") 
      .then((res) => { 
        if (!res.ok) { 
          throw new Error("Failed to fetch"); 
        } 
        return res.json(); 
      }) 
      .then((data) => { 
        setColors(data.colors); 
        setLoading(false); 
      }) 
      .catch((err) => { 
        setError(err.message); 
        setLoading(false); 
      }); 
  }, []); 
 
  if (loading) return <Loader />; 
  if (error) return <p>{error}</p>; 
 
  return <DataList colors={colors} />; 
} 
 
export default App; 