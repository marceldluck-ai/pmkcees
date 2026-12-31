import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewYearExperience from "@/components/NewYearExperience";
import {
  getGreetingBySlug,
  PERSONAL_GREETINGS,
} from "@/lib/greetings";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PERSONAL_GREETINGS.map((person) => ({
    slug: person.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipient = getGreetingBySlug(slug);

  if (!recipient) {
    return {
      title: "Pesan Tidak Ditemukan — PMK Cees",
    };
  }

  return {
    title: `New Year 2027 untuk ${recipient.name} — PMK Cees`,
    description: `Surat Tahun Baru 2027 khusus untuk ${recipient.name} dari keluarga PMK Cees. One in Faith, United in Love.`,
    openGraph: {
      title: `New Year 2027 untuk ${recipient.name} — PMK Cees`,
      description: `Ada pesan Tahun Baru 2027 khusus untukmu, ${recipient.name}. One in Faith, United in Love.`,
    },
  };
}

export default async function PersonalGreetingPage({ params }: PageProps) {
  const { slug } = await params;
  const recipient = getGreetingBySlug(slug);

  if (!recipient) {
    notFound();
  }

  return <NewYearExperience recipient={recipient} />;
}