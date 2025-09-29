import { useState } from "react";
import { superbase } from "../product";

export const useSuperbase = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [filterData, setFilterData] = useState<any[]>([]);
  const [singleProduct, setSingleProduct] = useState<any>(null);
  const [mensClothing, setMensClothing] = useState<any[]>([]);
  const [womensClothing, setWomensClothing] = useState<any[]>([]);

  const getDataFromSupabase = async () => {
    const { data, error } = await superbase.from("Product_Name").select("*");
    if (data) setProducts(data);
    if (error) console.error(error);
  };

  const getFilterData = async (query: string) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .or(
        `title.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`
      );
    if (data) setFilterData(data);
    if (error) console.error(error);
  };

  const getSingleProduct = async (id: number) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .eq("id", id)
      .single();
    if (data) setSingleProduct(data);
    if (error) console.error(error);
  };

  const getMensClothing = async (category: string) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .ilike("category", `%${category}%`);
    if (data) setMensClothing(data);
    if (error) console.error(error);
  };

  const getWomensClothing = async (category: string) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .ilike("category", `%${category}%`);
    if (data) setWomensClothing(data);
    if (error) console.error(error);
  };

  return {
    products,
    getDataFromSupabase,
    filterData,
    getFilterData,
    singleProduct,
    getSingleProduct,
    mensClothing,
    getMensClothing,
    womensClothing,
    getWomensClothing,
  };
};
