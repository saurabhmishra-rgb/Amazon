import { useState } from "react";
import { superbase } from "../product";

export type Product = {
  id: string;
  title: string;
  price: number;
  description?: string;
  image?: string;
  category?: string;
};

export const useSuperbase = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filterData, setFilterData] = useState<Product[]>([]);
  const [singleProduct, setSingleProduct] = useState<Product | null>(null);
  const [mensClothing, setMensClothing] = useState<Product[]>([]);
  const [womensClothing, setWomensClothing] = useState<Product[]>([]);

  const getDataFromSupabase = async () => {
    const { data, error } = await superbase.from("Product_Name").select("*");
    if (data) setProducts(data as Product[]);
    if (error) console.error(error);
  };

  const getFilterData = async (query: string) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .or(
        `title.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`
      );
    if (data) setFilterData(data as Product[]);
    if (error) console.error(error);
  };

  const getSingleProduct = async (id: string) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .eq("id", id)
      .single();
    if (data) setSingleProduct(data as Product);
    if (error) console.error(error);
  };

  const getMensClothing = async (category: string) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .ilike("category", `%${category}%`);
    if (data) setMensClothing(data as Product[]);
    if (error) console.error(error);
  };

  const getWomensClothing = async (category: string) => {
    const { data, error } = await superbase
      .from("Product_Name")
      .select("*")
      .ilike("category", `%${category}%`);
    if (data) setWomensClothing(data as Product[]);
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
