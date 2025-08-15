import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';

function Report() {

    const apiUrl = import.meta.env.VITE_API_URL;
    const { loading, error, data, fetchData } = useFetch();

    const getStudentReport = async () => { await fetchData(`${apiUrl}/report/student`) }

    const handleDownload = () => {
        const headers = [
            'S No', 'User ID', 'Member Name 1', 'Member Name 2',
            'Contact No', 'Department', 'College', 'Scores', 'Updated At'
        ];

        const sheetData = [
            headers, ...data.map((user, index) => [
                index + 1, user.userId, user.memberName1 || '', user.memberName2 || '',
                user.contactNo || '', user.deptName, user.clgName, user.scores,
                new Date(user.updatedAt).toLocaleString()
            ])
        ]

        const ws = XLSX.utils.aoa_to_sheet(sheetData);
        const wb = { Sheets: { data: ws }, SheetNames: ['data'] };
        const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const blob = new Blob([excelBuffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
        });
        saveAs(blob, 'Scores Report.xlsx');
    }

    return (
        <div className='p-6 w-full space-y-6'>
            {/* Button */}
            <div className='flex justify-end'>
                <button
                    onClick={getStudentReport}
                    className="bg-blue-600 w-44 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                >
                    Get Student Report
                </button>
            </div>

            {/* Loading */}
            {loading && (
                <div className="text-center py-4 text-blue-600 font-semibold">
                    Loading Staff Report ...
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="text-center py-4 text-red-500 font-semibold">
                    Error: {error}
                </div>
            )}

            {/* Table */}
            {!loading && !error && data?.length > 0 && (
                <div className="overflow-x-auto flex flex-col">
                    <button
                        onClick={handleDownload}
                        className="mb-6 w-40 bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                    >
                        Download Excel
                    </button>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-center bg-white rounded-lg shadow-md border border-gray-200">
                            <thead className="bg-blue-600 text-white font-sans">
                                <tr>
                                    {[
                                        "S No", "User ID", "Member Name 1", "Member Name 2",
                                        "Contact No", "Department", "College", "Scores", "Updated At"
                                    ].map((header, idx) => (
                                        <th key={idx} className="px-4 py-3 h-12 border uppercase border-gray-200 font-bold text-md">
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((user, index) => (
                                    <tr
                                        key={index}
                                        className={`h-12 font-semibold transition-colors uppercase duration-200 hover:bg-blue-50 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                                    >
                                        <td className="px-4 py-2 border border-gray-200 text-md">{index + 1}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{user.userId}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{user.memberName1}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{user.memberName2}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{user.contactNo}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{user.deptName}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{user.clgName}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{user.scores}</td>
                                        <td className="px-4 py-2 border border-gray-200 text-md">{new Date(user.updatedAt).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* No Data */}
            {!loading && !error && data?.length === 0 && (
                <div className="text-center text-gray-500 py-4">No student report available.</div>
            )}

        </div>
    )
}

export default Report