"use client"

import { useGetPurchasesQuery } from "../state/api";
import Header from "../(components)/Header";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

const columns: GridColDef[] = [
    { field: "purchaseId", headerName: "ID", width: 90 },
    { field: "name", headerName: "Name", width: 200 },
    {
        field: "unitCost",
        headerName: "Unit Cost",
        width: 110,
        type: "number",
        valueGetter: (value, row) => `$${row.unitCost}`
    },
    {
        field: "quantity",
        headerName: "Stock Quantity",
        width: 150,
        type: "number"
    },
    {field: "manufacturer", headerName: "Manufacturer", width: 110 }
]

const Inventory = () => {
    const { data: purchases, isError, isLoading } = useGetPurchasesQuery();
    console.log("purchases:", purchases);

    if (isLoading) {
        return <div className="py-4">Loading...</div>
    }

    if (isError || !purchases ) {
        return (
            <div className="text-center text-red-500 py-4">
                Failed to fetch inventory
            </div>
        )
    }

    return (
        <div className="flex flex-col">
            <Header name="Inventory"/>
            <DataGrid 
                rows={purchases}
                columns={columns}
                getRowId={(row) => row.purchaseId}
                checkboxSelection
                className="bg-white shadow rounded-lg border border-gray-200 mt-5 !text-gray-700"
            />
        </div>
    )
}

export default Inventory;