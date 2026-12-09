"use client";
import { LayoutGrid } from "@/components/ui/layout-grid";

export function LayoutGridDemo() {
  return (
    <div className="h-screen py-20 w-full">
      <LayoutGrid cards={cards} />
    </div>
  );
}

const Skeleton = ({ title, text }: { title: string; text: string }) => (
  <div>
    <p className="font-bold md:text-4xl text-xl text-white">{title}</p>
    <p className="font-normal text-base my-4 max-w-lg text-neutral-200">{text}</p>
  </div>
);

const cards = [
  { id: 1, className: "md:col-span-2", content: <Skeleton title="House in the woods" text="A serene and tranquil retreat, this house in the woods offers a peaceful escape from the hustle and bustle of city life." />,
    thumbnail: "https://cdn.21st.dev/assets/mirror/5f/5fdbf559479c57d500e8f7342760bc16da5eae2465859d5d5d1883dbcf5732c1.jpg" },
  { id: 2, className: "col-span-1", content: <Skeleton title="House above the clouds" text="Perched high above the world, this house offers breathtaking views and a unique living experience." />,
    thumbnail: "https://cdn.21st.dev/assets/mirror/c8/c8a1abea674a7d46e7bda6baa37fa773fb5f65f153d6e56c73943df1f630ef09.jpg" },
  { id: 3, className: "col-span-1", content: <Skeleton title="Greens all over" text="A house surrounded by greenery and nature's beauty." />,
    thumbnail: "https://cdn.21st.dev/assets/mirror/cd/cd2781e54b9f47ec3efb0484ea8da963bbccf76f3c5818ceef4f3b0f621397a8.jpg" },
  { id: 4, className: "md:col-span-2", content: <Skeleton title="Rivers are serene" text="A house by the river is a place of peace and tranquility." />,
    thumbnail: "https://cdn.21st.dev/assets/mirror/17/17ecf84b41fad56074865c0216363f50b2dc2d87b9ff3647ca6130c3a16e1300.jpg" },
];
