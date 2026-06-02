import { notFound } from "next/navigation";
import Modal from "@/components/Modal";
import DesignDetail from "@/components/DesignDetail";
import { getDesignBySlug } from "@/lib/slug";

type Props = { params: Promise<{ lang: string; slug: string }> };

export default async function DesignModal({ params }: Props) {
  const { lang, slug } = await params;
  const design = getDesignBySlug(slug);
  if (!design) notFound();

  return (
    <Modal>
      <DesignDetail design={design} lang={lang} slug={slug} variant="modal" />
    </Modal>
  );
}
