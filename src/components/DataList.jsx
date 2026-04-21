function DataList({ colors }) { 
  return ( 
    <div> 
      {colors.map((color, index) => ( 
        <div key={index}> 
          <p>{color.name}</p> 
          <div 
            style={{ 
              width: "100px", 
              height: "30px", 
              backgroundColor: color.hex, 
            }} 
          ></div> 
        </div> 
      ))} 
    </div> 
  ); 
} 
 
export default DataList; 