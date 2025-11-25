import React from 'react';
import { useSelector } from "react-redux";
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
    return (
        <section className="table">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Current AQI Data</h3>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white rounded-lg shadow-sm">
                    <thead>
                        <tr className="bg-gray-50">
                            {tableHeadings.map((itm: string) => 
                                <th key={itm} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                                    {itm}
                                </th>
                            )}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {historyArr.map((eachItm: string) => {
                            const historyItemLastIndex: number = historyObject[eachItm].length-1;
                            const itm: TableItemTypes = historyObject[eachItm][historyItemLastIndex];
                            return <TableRow itm={itm} key={`${itm.city}-${itm.aqi}`} />
                        })}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default Table;