import type { ReactNode } from "react";
import Card from "../ui/Card";

interface Props{

    title:string;

    value:string|number;

    icon:ReactNode;

}

function StatCard({

    title,

    value,

    icon

}:Props){

    return(

        <Card className="stat-card">

            <div className="stat-icon">

                {icon}

            </div>

            <div>

                <p>

                    {title}

                </p>

                <h2>

                    {value}

                </h2>

            </div>

        </Card>

    );

}

export default StatCard;