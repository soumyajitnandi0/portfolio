'use client';

import { ReactNode } from 'react';

interface Column<T> {
    header: string;
    accessor: keyof T | ((item: T) => ReactNode);
}

interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
}

export default function DataTable<T extends { _id: string }>({ columns, data, onEdit, onDelete }: DataTableProps<T>) {
    return (
        <div className="overflow-x-auto bg-[#dde1d1]/5 border border-[#dde1d1]/10 rounded-lg">
            <table className="w-full text-left">
                <thead className="bg-[#dde1d1]/10 text-[#dde1d1] uppercase text-xs font-bold">
                    <tr>
                        {columns.map((col, index) => (
                            <th key={index} className="px-6 py-3">
                                {col.header}
                            </th>
                        ))}
                        {(onEdit || onDelete) && <th className="px-6 py-3 text-right">Actions</th>}
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#dde1d1]/10">
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length + (onEdit || onDelete ? 1 : 0)} className="px-6 py-8 text-center text-[#dde1d1]/50">
                                No data available
                            </td>
                        </tr>
                    ) : (
                        data.map((item) => (
                            <tr key={item._id} className="hover:bg-[#dde1d1]/5 transition-colors text-[#dde1d1]/80">
                                {columns.map((col, index) => (
                                    <td key={index} className="px-6 py-4 whitespace-nowrap">
                                        {typeof col.accessor === 'function'
                                            ? col.accessor(item)
                                            : (item[col.accessor] as ReactNode)}
                                    </td>
                                ))}
                                {(onEdit || onDelete) && (
                                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                                        {onEdit && (
                                            <button
                                                onClick={() => onEdit(item)}
                                                className="text-blue-400 hover:text-blue-300 font-medium"
                                            >
                                                Edit
                                            </button>
                                        )}
                                        {onDelete && (
                                            <button
                                                onClick={() => onDelete(item)}
                                                className="text-red-400 hover:text-red-300 font-medium ml-2"
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                )}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}
