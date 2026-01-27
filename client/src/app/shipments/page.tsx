"use client"

import { useGetPurchasesQuery } from "../state/api"
import { useState } from "react"

import CardUpcomingShipments from "./CardUpcomingShipments"

const Shipments = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data: purchases, isLoading, isError } = useGetPurchasesQuery(searchTerm);

    if (isLoading) {
        return <div className="py-4">Loading...</div>
    }

    if (isError || !purchases) {
        return (
            <div className="text-center text-red-500 py-4"> 
                Failed to fetch shipments
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xl:overflow-auto gap-10 pb-4 custom-grid-rows">
            <CardUpcomingShipments />
        </div>
    )
}

export default Shipments