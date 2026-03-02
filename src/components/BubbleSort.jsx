import React, { useState } from 'react'
import { speak } from '../utils/Speacker';

const BubbleSort = () => {
    const [array, setArray] = useState([]);
    const [highlight, setHighlight] = useState(0);
    const [speed, setSpeed] = useState(1000);
    const generateArray=()=>{
        let ar=[];
        for(let i=0;i<10;i++){
            ar.push(Math.floor(Math.random()*20+1))
        }
        setArray(ar)
    } 
    
    const bubbleSort=async ()=>{
        let ar=[...array];
        for(let i=0;i<ar.length;i++){
            for(let j=0;j<ar.length-i-1;j++){
                let flag=false;
                await compare(j, j+1, ar);
                setHighlight(j);
                await sleep(speed)
                if(ar[j] > ar[j+1]){
                    setHighlight(j+1);
                    speak(`${ar[j]} is greater than ${ar[j+1]} so we need to swap them both Swapping ${ar[j]} and ${ar[j+1]}`);
                    let temp = ar[j];
                    ar[j] = ar[j+1];
                    ar[j+1] = temp;
                    setArray([...ar]);
                    await sleep(speed)
                    flag=!flag;
                }
                if(flag==false){
                    speak(`No swapping needed in this pass move pointer to next element`); 
                } 
                await sleep(speed)
            }
        }
        speak("array is completely sorted");
    }
    const sleep=(ms)=>{
        return new Promise(resolve=>setTimeout(resolve,ms));
    }
    //speaker function
    function compare(i, j, arr) {
       return speak(`Comparing ${arr[i]} and ${arr[j]}`);
    }


  return (
    <>
    <button onClick={generateArray}>Genenerate Random Array</button>
    <button onClick={bubbleSort}>Sort</button>
    <input 
    type="range"
    min={50} 
    max={6000}
    placeholder='speed control'
    value={speed}
    onChange={(e)=>setSpeed(e.target.value)}
     />
    <div style={{display:'flex',flexDirection:"column"}}>
       <div style={{display:"flex", justifyContent:"center",alignItems:"center", fontSize:20, position:"fixed"}}>
         {array.map((value, index)=>(
            <div
            key={index}
             style={{height:35,
                width:40,
                margin:5,
                backgroundColor:"lightgray",
            }}>{value}</div>
        ))}
       </div>
        <div style={{display:"flex"}}>
            {array.map((value, index)=>(
            <div key={index}
            style={{
              height: value * 20,
              width: 40,
              margin: 5,
              backgroundColor: index===highlight ? "green" : "blue",
                transition: `height ${speed}ms ease-in-out`
            }}
            >
            </div>
        )
        )}
        </div> 
    </div>
    </>
  )
}

export default BubbleSort