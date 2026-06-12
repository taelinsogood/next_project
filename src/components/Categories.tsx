"use client"

import { Briefcase, Footprints, Glasses, Hand, Shirt, ShoppingBasket, Venus } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react'

const categories = [
  {
    name: "All",
    icon: <ShoppingBasket className="w-4 h-4" />,
    slug: "all",
  },
  {
    name: "T-shirts",
    icon: <Shirt className="w-4 h-4" />,
    slug: "t-shirts",
  },
  {
    name: "Shoes",
    icon: <Footprints className="w-4 h-4" />,
    slug: "shoes",
  },
  {
    name: "Accessories",
    icon: <Glasses className="w-4 h-4" />,
    slug: "accessories",
  },
  {
    name: "Bags",
    icon: <Briefcase className="w-4 h-4" />,
    slug: "bags",
  },
  {
    name: "Dresses",
    icon: <Venus className="w-4 h-4" />,
    slug: "dresses",
  },
  {
    name: "Jackets",
    icon: <Shirt className="w-4 h-4" />,
    slug: "jackets",
  },
  {
    name: "Gloves",
    icon: <Hand className="w-4 h-4" />,
    slug: "gloves",
  },
];

const Categories = () => {
  // 현재 URL의 쿼리 파라미터를 읽음 (예시: category=shoes)
  // useSearchParams() -> “URL 뒤에 있는 ?category=shoes&page=2 부분을 읽을 수 있게 해주는 도구
  const searchParams = useSearchParams();

  const router = useRouter();

  // 현재 페이지의 기본 경로(/products)을 알 수 있음
  const pathname = usePathname();
  
  // 지금 주소에 있는 category 값을 꺼내는 코드야.
  // 예를 들어 URL이 /products?category=shoes라면
  // 👉 selectedCategory에는 "shoes"가 들어가.
  const selectedCategory = searchParams.get("category");

  console.log(searchParams)

  const handleChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams);
    params.set("category", value || "all")
    router.push(`${pathname}?${params.toString()}`, {scroll: false});
  }

  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 bg-gray-100 p-2 rounded-lg mb-4 text-sm'>
      {categories.map((category) => (
        <div 
          className={`flex items-center justify-center gap-2 cursor-pointer px-2 py-1 rounded-md 
          ${category.slug === selectedCategory ? "bg-white" : "text-gray-500"}`} 
          key={category.name}
          onClick={() => handleChange(category.slug)}
        >
          {category.icon}
          {category.name}
        </div>
      ))}
    </div>
  )
}

export default Categories