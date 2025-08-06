import React from 'react'
import "./BarChartBox.scss"
import { ResponsiveContainer,Bar,BarChart, Tooltip, } from 'recharts'
type Props={
    title:string;
    color:string;
    dataKey:string;
    chartData:Object[];
}
export default function BarChartBox(props:Props) {
  return (
    <div className='barCharTBox'>
        <h1>{props.title}</h1>
        <div className="chart">
        <ResponsiveContainer width="100%" height={150}>
        <BarChart  data={props.chartData}>
            <Tooltip 
            contentStyle={{background:"#2a3447",borderRadius:"5px"}}
            labelStyle={{display:"none"}}
            cursor={{fill:"none"}}/>
          <Bar dataKey={props.dataKey} fill={props.color} />
        </BarChart>
      </ResponsiveContainer>
        </div>
    </div>
  )
}
