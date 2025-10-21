import React from 'react';
import { getAQIColorClass } from "../../../../utils";
import { TableRowPropTypes } from "../../types";
import "./TableRow.scss";

const TableRow: React.FC<TableRowPropTypes> = ({ itm }) => {
    return (
        <tr className="table-row hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{itm.city}</td>
            <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${getAQIColorClass(itm.aqi)}`}>
                {itm.aqi.toFixed(2)}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(itm.timeStamp).toLocaleString().replace(" GMT", "")}
            </td>
        </tr>
    )
}

export default TableRow;