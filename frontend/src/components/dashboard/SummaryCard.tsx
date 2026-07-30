import Card from "../ui/Card";

interface Props {

    title: string;

    value: number | string;

}

function SummaryCard({

    title,
    value

}: Props) {

    return (

        <Card>

            <h4>{title}</h4>

            <h2>{value}</h2>

        </Card>

    );

}

export default SummaryCard;