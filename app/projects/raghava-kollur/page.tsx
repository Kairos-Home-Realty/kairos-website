import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { LeadActionButton } from "@/components/leads/LeadFlow";
import { FEATURED_PROJECTS } from "@/constants/site";
import { getProjectDetailsWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Raghava Kollur Villas | Kairos Home Realty",
  description: "Explore Raghava Kollur 4 BHK triplex villas in Hyderabad with 335–400 sq. yd. plots and private pools, based on supplied project materials.",
};

export default function RaghavaKollurPage() {
  const project = FEATURED_PROJECTS.find((item) => item.name === "Raghava Kollur");
  if (!project) notFound();

  return (
    <>
      <section className="bg-navy-gradient pt-32 pb-14 text-white md:pt-40 md:pb-20">
        <div className="container-xl px-6 lg:px-12">
          <FadeIn>
            <a href="/projects" className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"><ArrowLeft size={16} /> All projects</a>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Raghava · Kollur, Hyderabad</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold md:text-6xl">Raghava Kollur</h1>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/75 md:text-base"><MapPin size={17} />{project.location}</p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">{project.overview}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <LeadActionButton project={project.name} size="lg">Ask about this project <ArrowRight size={17} /></LeadActionButton>
              <a href={getProjectDetailsWhatsAppUrl(project.name)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#25D366]/15"><MessageCircle size={17} /> WhatsApp</a>
              <a href="#details" className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10">View project details</a>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-xl2 border border-white/15 shadow-card"><Image src={project.coverImage!} alt="Raghava Kollur modern villa community" fill priority sizes="(max-width: 1024px) 100vw, 1100px" className="object-cover" /></div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-offwhite py-8"><div className="container-xl grid grid-cols-2 gap-4 px-6 sm:grid-cols-3 lg:grid-cols-6 lg:px-12">{project.quickFacts?.map((fact) => <div key={fact.label} className="rounded-xl bg-white p-5 shadow-card"><p className="text-xs font-semibold uppercase tracking-wide text-gold-dark">{fact.label}</p><p className="mt-2 text-sm font-medium leading-relaxed text-navy">{fact.value}</p></div>)}</div></section>

      <section id="details" className="section-pad scroll-mt-24 bg-white"><div className="container-xl grid gap-10 px-6 lg:grid-cols-[1.1fr_.9fr] lg:items-start lg:px-12"><FadeIn><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">Project snapshot</span><h2 className="mt-3 font-display text-3xl font-semibold text-navy md:text-4xl">A closer look at Raghava Kollur</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{project.specifications?.map((group) => <article key={group.category} className="rounded-xl2 bg-offwhite p-6 shadow-card"><h3 className="font-display text-xl font-semibold text-navy">{group.category}</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate/75">{group.details.map((detail) => <li key={detail} className="flex gap-2"><span className="text-gold-dark">•</span><span>{detail}</span></li>)}</ul></article>)}</div></FadeIn><FadeIn direction="left"><div className="rounded-xl3 bg-navy p-7 text-white shadow-soft md:p-9"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Promotional terms</p><h2 className="mt-3 font-display text-2xl font-semibold">50% now · 50% at handover</h2><p className="mt-4 text-sm leading-relaxed text-white/70">This payment split and the 2027 handover date are reproduced from the supplied promotional materials. They are not a booking guarantee; request current written terms and villa-specific documentation before making a decision.</p><LeadActionButton project={project.name} size="lg" className="mt-7">Request current details <ArrowRight size={17} /></LeadActionButton></div></FadeIn></div></section>

      {project.galleryImages && <section className="section-pad bg-offwhite"><div className="container-xl px-6 lg:px-12"><FadeIn><div className="mb-8 max-w-2xl"><span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">Supplied project visuals</span><h2 className="mt-3 font-display text-3xl font-semibold text-navy md:text-4xl">Villa and community gallery</h2><p className="mt-3 text-sm leading-relaxed text-slate/70">Images are supplied promotional visuals. Renderings and offers are illustrative and should be confirmed with the builder.</p></div></FadeIn><StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{project.galleryImages.map((image) => <StaggerItem key={image.src}><a href={image.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl2 border border-navy/10 bg-white p-2 shadow-card"><Image src={image.src} alt={image.alt} width={900} height={1600} className="h-auto w-full rounded-lg object-cover" /><p className="px-3 py-3 text-sm text-slate/70">{image.alt} · Open larger image</p></a></StaggerItem>)}</StaggerContainer></div></section>}

      <section className="bg-navy-gradient py-16 text-white md:py-20"><div className="container-xl px-6 text-center lg:px-12"><FadeIn><h2 className="font-display text-3xl font-semibold md:text-4xl">Interested in Raghava Kollur?</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70">Contact Kairos for current villa availability, pricing, documentation and a guided project conversation.</p><div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><LeadActionButton project={project.name} size="lg">Request project details <ArrowRight size={17} /></LeadActionButton><a href={getProjectDetailsWhatsAppUrl(project.name)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366] px-7 py-4 text-sm font-semibold text-white hover:bg-[#25D366]/15"><MessageCircle size={17} /> WhatsApp</a></div><p className="mx-auto mt-8 max-w-4xl text-xs leading-relaxed text-white/55">Project information, RERA number, payment promotion, handover date and visuals are based on supplied materials. Confirm current approvals, RERA records, availability, pricing, taxes, charges, specifications and payment terms with the builder before booking.</p></FadeIn></div></section>
    </>
  );
}
