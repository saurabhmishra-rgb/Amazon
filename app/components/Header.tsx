"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/superbase/hooks/redux";
import { superbase } from "@/lib/superbase/product";
import type { User } from "@supabase/supabase-js"; // ✅ import User type

// Example cart item type (can reuse from Redux slice if already defined)
type CartItem = {
  id: string;
  title: string;
  price: number;
  image?: string;
  quantity?: number;
};

const itemList = [
  "All",
  "Prime",
  "New Releases",
  "Customer Service",
  "Electronics",
  "Fashion",
  "Home & Kitchen",
  "Amazon Pay",
  "Computers",
  "Books",
];

const Header: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState<string>("");
  const [user, setUser] = useState<User | null>(null); // ✅ no more any
  const cart = useAppSelector((state) => state.cart.cart) as CartItem[];

  // Handle search
  const searchHandler = () => {
    if (!query.trim()) return; // Prevent empty search
    router.push(`/search/${query}`);
    setQuery("");
  };

  // Get signed-in user data
  useEffect(() => {
    const getUserData = async () => {
      const { data } = await superbase.auth.getUser();
      setUser(data.user ?? null);
    };
    getUserData();
  }, []);

  // Handle sign out
  const handleSignOut = async () => {
    await superbase.auth.signOut();
    setUser(null);
    router.push("/signin");
  };

  return (
    <header className="bg-[#131921] text-white">
      {/* Top Navbar */}
      <div className="flex items-center space-x-6 px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center cursor-pointer">
          <Image
            src="/amazon-logo-2.webp"
            alt="Amazon Logo"
            width={120}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Search Bar */}
        <div className="w-[70%] flex items-center">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="Search Amazon.in"
            aria-label="Search input"
            className="flex-grow p-2 bg-[#ffffff] rounded-l-md text-black focus:outline-none"
          />
          <button
            onClick={searchHandler}
            aria-label="Search button"
            className="bg-[#febd69] p-3 rounded-r-md hover:bg-[#f3a847]"
          >
            <IoMdSearch className="h-4 w-5 text-black" />
          </button>
        </div>

        {/* Account */}
        <div className="cursor-pointer">
          {user ? (
            <div>
              <p className="text-xs">Hello, {user.email}</p>
              <p className="font-bold text-sm">& Account & Lists</p>
              <button
                onClick={handleSignOut}
                className="text-xs text-yellow-400 underline mt-1"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div onClick={() => router.push("/signin")}>
              <p className="text-xs">Sign in</p>
              <p className="font-bold text-sm">& Account & Lists</p>
            </div>
          )}
        </div>

        {/* Returns & Orders */}
        <div className="cursor-pointer">
          <p className="text-xs">Returns</p>
          <p className="font-bold text-sm">& Orders</p>
        </div>

        {/* Cart */}
        <div onClick={() => router.push("/cart")} className="cursor-pointer">
          <p className="relative top-2 ml-3">{cart.length}</p>
          <div className="flex cursor-pointer">
            <FaCartShopping size={40} />
            <h2 className="mt-4">Cart</h2>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="bg-[#232f3e] w-full p-2 flex flex-wrap">
        {itemList.map((item, idx) => (
          <Link
            key={idx}
            href={`/${item}`}
            className="mx-2 hover:border border border-transparent hover:border-white p-2"
          >
            {item}
          </Link>
        ))}
      </div>
    </header>
  );
};

export default Header;
