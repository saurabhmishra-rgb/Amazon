"use client";

import SearcResult from "@/app/components/SearcResult";
import { useSuperbase } from "@/lib/superbase/hooks/useSuperbase";

import { useParams } from "next/navigation";
import React, { useEffect } from "react";

const Page = () => {
  const { query } = useParams<{ query: string }>();
  const { filterData, getFilterData } = useSuperbase();

  // Fetch the filter query
  useEffect(() => {
    if (query) {
      getFilterData(query);
    }
  }, [query, getFilterData]);

  // Provide fallback values for required fields
  const safeFilterData = filterData.map((item) => ({
    ...item,
    description: item.description || "No description available",
    image: item.image || "/default-image.png",
  }));

  // Log updated data
  useEffect(() => {
    console.log("Filtered data updated:", safeFilterData);
  }, [safeFilterData]);

  return (
    <div className="text-black">
      <SearcResult filterData={safeFilterData} />
    </div>
  );
};

export default Page;
