"use client";
import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/categories";

type CategoryChipsProps = {
  onClick?: (id: string) => void;
};

export default function CategoryChips({ onClick }: CategoryChipsProps = {}) {
  return (
    <div className="py-8">
      <div className="bg-black text-white py-6 mb-8">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center">
          Browse by Category
        </h2>
      </div>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={c.href}
              onClick={() => onClick?.(c.id)}
              className="flex flex-col items-center justify-center bg-black text-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:translate-x-1 hover:-translate-y-1 transition-all group"
            >
              <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                {c.emoji}
              </span>
              <span className="font-semibold text-sm">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
