"use client";

import SearcResult from "@/app/components/SearcResult";
import { useSuperbase } from "@/lib/superbase/hooks/useSuperbase";

import { useParams } from "next/navigation";
import React, { useEffect } from "react";

const Page = () => {
  const { query } = useParams<{ query: string }>();
  const { filterData, getFilterData } = useSuperbase();
  //fetch the filter query 
  useEffect(() => {
    if (query) {
      getFilterData(query)
    }
  }, [query]);

  //log updated data

  useEffect(() => {
    console.log("Filtered data updated:", filterData);
  }, [filterData]);
  return (
    <div className="text-black">
      {/* <h1>Search results for: {query}</h1> */}
      <SearcResult filterData={filterData} />
    </div>
  );
};

export default Page;
