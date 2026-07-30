import {

BarChart,

Bar,

XAxis,

YAxis,

ResponsiveContainer,

Tooltip,

} from "recharts";

interface Props{

data:{

unit:string;

probability:number;

}[];

}

function RecommendationChart({

data,

}:Props){

return(

<div className="chart-card">

<h2>

Visualisasi Probabilitas

</h2>

<div style={{width:"100%",height:320}}>

<ResponsiveContainer>

<BarChart

layout="vertical"

data={data}

>

<XAxis

type="number"

domain={[0,100]}

/>

<YAxis

type="category"

dataKey="unit"

width={80}

/>

<Tooltip/>

<Bar

dataKey="probability"

radius={[0,8,8,0]}

/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

);

}

export default RecommendationChart;