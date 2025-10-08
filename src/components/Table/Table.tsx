import React from 'react';
import { useSelector } from "react-redux";
import { Button } from '../ui/button';
import { ArrowUpDown, Eye, Download } from 'lucide-react';
import { TableItemTypes } from './types';
import { StateTypes } from '../../redux';
import TableRow from './components/TableRow';
import "./Table.scss";

const tableHeadings: string[] = [
    "City", "Current AQI", "Last Updated"
];

const Table: React.FC = () => {
    const historyObject: any = useSelector((state: StateTypes) => state.historyObject);
    const historyArr = Object.keys(historyObject);

    const handleSort = () => {
        console.log('Sorting table...');
        // Add sort logic here
    };

    const handleViewDetails = () => {
        console.log('Viewing details...');
        // Add view details logic here
    };

    const handleExportTable = () => {
        console.log('Exporting table data...');
        // Add export logic here
    };

    return (
        <section className="table">
            <div className="table-actions flex gap-2 mb-4">
                <Button
                    onClick={handleSort}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1"
                >
                    <ArrowUpDown size={14} />
                    Sort by AQI
                </Button>
                <Button
                    onClick={handleViewDetails}
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-1"
                >
                    <Eye size={14} />
                    View Details
                </Button>
                <Button
                    onClick={handleExportTable}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1"
                >
                    <Download size={14} />
                    Export CSV
                </Button>
            </div>
            <table>
                <thead>
                    <tr>
                        {tableHeadings.map((itm: string) => <th key={itm}>{itm}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {historyArr.map((eachItm: string) => {
                        const historyItemLastIndex: number = historyObject[eachItm].length-1;
                        const itm: TableItemTypes = historyObject[eachItm][historyItemLastIndex];
                        return <TableRow itm={itm} key={`${itm.city}-${itm.aqi}`} />
                    })}
                </tbody>
            </table>
        </section>
    )
}

export default Table;