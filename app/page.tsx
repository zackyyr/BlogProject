import { simpleBlogCard } from "./lib/interface";
import { client, urlFor } from "@/app/lib/sanity";
import Image from "next/image";
import Link from "next/link";

export const revalidate = 30;

async function getData() {
  const query = `
    *[_type == "blog"] {
      title,
      smallDescription,
      "currentSlug": slug.current,
      titleImage
    }
  `;

  return client.fetch(query);
}

export default async function Home() {
  const data: simpleBlogCard[] = await getData();

  return (
    <div className="space-y-6">
      {data.map((post) => (
        <Link
          key={post.currentSlug}
          href={`/d/${post.currentSlug}`}
          className="block"
        >
          <div className="flex gap-4 border-b pb-6 hover:bg-gray-50 transition">
            {post.titleImage && (
              <div className="relative w-32 h-20 flex-shrink-0">
                <Image
                  src={urlFor(post.titleImage)
                    .width(320)
                    .height(200)
                    .fit("crop")
                    .url()}
                  alt={post.title}
                  fill
                  className="rounded-md object-cover"
                />
              </div>
            )}

            <div className="space-y-1">
              <h2 className="text-lg font-semibold leading-tight">
                {post.title}
              </h2>

              <p className="text-sm text-gray-500">
                {post.smallDescription}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}