import { notFound } from "next/navigation";
import Modal from "@/components/Modal";
import WorkDetail from "@/components/WorkDetail";
import { getWorkBySlug } from "@/lib/slug";

type Props = { params: Promise<{ lang: string; slug: string }> };

export default async function WorkModal({ params }: Props) {
  const { lang, slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  return (
    <Modal>
      <WorkDetail work={work} lang={lang} slug={slug} variant="modal" />
    </Modal>
  );
}
