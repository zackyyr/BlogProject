import { client, urlFor } from "@/app/lib/sanity";
import Image from "next/image";
import { PortableText } from "@portabletext/react";

const portableTextComponents = {
  block: {
    h2: ({ children }: any) => <h2>{children}</h2>,
    normal: ({ children }: any) => <p>{children}</p>,
  },

  list: {
    bullet: ({ children }: any) => (
      <ul className="mb-6 list-disc list-inside">{children}</ul>
    ),
  },

  listItem: {
    bullet: ({ children }: any) => (
      <li className="ml-4">{children}</li>
    ),
  },

  marks: {
    strong: ({ children }: any) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({ children }: any) => <em className="italic">{children}</em>,
  },
};

async function getData(slug: string) {
  const query = `
    *[_type == "blog" && slug.current == $slug][0] {
      title,
      content,
      titleImage
    }
  `;
  return client.fetch(query, { slug });
}

export default async function BlogArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getData(slug);

  return (
    <article className="max-w-2xl mx-auto py-12">
      <h1 className="text-4xl font-bold mb-6">{data.title}</h1>

      {data.titleImage && (
        <Image
          src={urlFor(data.titleImage).width(1200).url()}
          alt={data.title}
          width={1200}
          height={600}
          className="rounded-lg mb-10"
        />
      )}

        <div className="prose prose-neutral lg:prose-xl max-w-none dark:prose-invert">
        <PortableText value={data.content} />
        </div>

    </article>
  );
}
