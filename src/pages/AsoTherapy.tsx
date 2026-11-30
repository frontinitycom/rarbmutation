import { FlaskConical, Building2 } from "lucide-react";
import asoFigure1 from "@/assets/research/aso-figure-1.png";
import { PageHero, HeroAccent } from "@/pages/WhoWeAre";
import { Reveal } from "@/components/site/Reveal";
import { AsoWorkflowFigure } from "@/components/site/AsoWorkflowFigure";
import type { Lang } from "@/content/site";

export default function AsoTherapy({ lang }: { lang: Lang }) {
  const de = lang === "de";

  return (
    <>
      <PageHero
        eyebrow={de ? "Personalisierte RNA-Therapie" : "Personalized RNA therapy"}
        title={<>N-of-1 <HeroAccent>{de ? "ASO-Therapie" : "ASO Therapy"}</HeroAccent></>}
        sub={de
          ? "Eine allelspezifische Antisense-Oligonukleotid-Therapie. Maßgeschneidert für Simon. Für viele weitere MCOPS12-Kinder von Bedeutung."
          : "An allele-specific antisense oligonucleotide therapy — tailored to Simon, the underlying development approach is amenable to other MCOPS12 patients."}
      />

      {/* What is an ASO */}
      <section className="container-tight pb-12 pt-4">
        <h2 className="font-display text-3xl font-bold text-navy mb-6">
          {de ? "Was ist eine Antisense-Oligonukleotid-Therapie (ASO)?" : "What is an Antisense Oligonucleotide (ASO) Therapy?"}
        </h2>
        <div className="space-y-5 text-foreground/85 leading-relaxed text-lg">
          <p>
              {de ? <>ASO-Therapeutika sind kurze, synthetische Stränge von Nukleotiden – den Bausteinen von DNA und RNA – welche in der Regel eine Länge von 15 bis 25 Einheiten aufweisen. Sie gehören zur Klasse der RNA-Therapeutika und zielen darauf ab, die genetischen Informationen auf RNA-Ebene zu verändern.</> : <>
ASO therapeutics are short, synthetic strands of nucleotides - the building blocks of DNA and RNA - typically 15 to 25 units in length. They are part of the RNA therapeutics class and are designed to bind with high specificity to a single messenger RNA (mRNA), the temporary "recipe" a cell uses to produce a protein.
              </>}
            </p>
          <p>
              {de ? <>Durch die Bindung an ihre Ziel-mRNA können ASOs entweder die Produktion krankheitsverursachender Proteine blockieren oder die mRNA so modifizieren, dass eine ansonsten verloren gegangene, normale Proteinfunktion wiederhergestellt wird. Dieser hochpräzise Mechanismus macht ASO-Therapeutika zu einem vielversprechenden Ansatz für die Behandlung eines breiten Spektrums monogenetischer Erkrankungen, einschließlich seltener Krankheiten (<a className="text-teal font-semibold hover:underline" href="https://www.nature.com/articles/s43856-023-00419-1" target="_blank" rel="noreferrer">Lauffer et al. 2024</a>). Da ASOs die Ziel-mRNA modifizieren und nicht die DNA selbst, sind ihre Effekte reversibel, was eine wiederholte Verabreichung erforderlich macht.</> : <>
By binding to their target mRNA, ASOs can either block the production of disease‑causing proteins or modify the mRNA in a way that restores normal protein function when it would otherwise be lost. This highly precise mechanism makes ASO therapeutics a powerful approach for treating a wide range of genetic disorders, including rare diseases (<a className="text-teal font-semibold hover:underline" href="https://www.nature.com/articles/s43856-023-00419-1" target="_blank" rel="noreferrer">Lauffer et al. 2024</a>). Since ASOs act on mRNA and not on DNA, their effects are reversible, meaning repeated dosing is required.
              </>}
            </p>
        </div>
      </section>

      {/* How does an ASO work in MCOPS12 */}
      <section className="bg-muted/40 py-16">
        <div className="container-tight">
          <h2 className="font-display text-3xl font-bold text-navy mb-6">
          {de ? "Wirkmechanismus einer ASO-Therapie bei MCOPS12-Patient:innen" : "How does an ASO therapy work in patients with MCOPS12?"}
        </h2>
          <div className="space-y-5 text-foreground/85 leading-relaxed text-lg">
            <p>
              {de ? <>MCOPS12 ist in der Regel eine autosomal-dominante Erkrankung, somit ist eine Veränderung in nur einer der beiden Kopien des <em>RARB</em>-Gens ausreichend, um die Krankheit zu verursachen. Ein ASO kann so konzipiert werden, dass es die mutierte <em>RARB</em>-mRNA selektiv erkennt und an diese bindet.</> : <>
In most patients with MCOPS12, one copy of the <em>RARB</em> gene is mutated while the other copy stays healthy (wild-type = carries no mutation). Both copies produce mRNA, but only the mutant mRNA leads to the production of a harmful RARB protein variant. An ASO can be designed to selectively recognize and bind to the mutant <em>RARB</em> mRNA.
              </>}
            </p>
            <p>
              {de ? <>Nach dem Eintritt in die Zelle bindet das ASO über Watson-Crick-Basenpaarung an seine Ziel-mRNA und bildet einen RNA-DNA-Duplex (Abbildung 1, Bild 2). Dieser Duplex wird von einem körpereigenen Enzym namens RNase H1 erkannt, welches die mRNA spaltet und abbaut. Infolgedessen kann das mutierte Protein nicht mehr hergestellt werden. Dieser Mechanismus wird als mRNA-Knockdown bezeichnet.</> : <>
After entering the cell, the ASO binds to its target mRNA through Watson–Crick base pairing, forming a short RNA–DNA duplex (Figure 1, Panel 2). This duplex is detected by a natural enzyme called RNase H1, which cuts and degrades the mRNA. As a result, the mutant protein can no longer be produced. This mechanism is known as <strong>mRNA knockdown</strong>.
              </>}
            </p>
            <p>
              {de ? <>Für die Behandlung von MCOPS12 muss das ASO „allelspezifisch“ sein. Das bedeutet, es reduziert selektiv die mutierte <em>RARB</em>-mRNA, während die gesunde mRNA unangetastet bleibt. Diese Selektivität ist essenziell, da RARB eine Schlüsselrolle bei der normalen Gehirnentwicklung spielt. Ein vollständiger Verlust des gesunden Proteins würde zu Symptomen führen, die denen von MCOPS12 ähnlich sind (<a className="text-teal font-semibold hover:underline" href="https://www.sciencedirect.com/science/article/pii/S0301008222000326?via%3Dihub" target="_blank" rel="noreferrer">Ciancia et al. 2022</a>).</> : <>
For MCOPS12, the ASO must be "allele-specific" - meaning it selectively reduces the mutant <em>RARB</em> mRNA while leaving the healthy mRNA untouched. This selectivity is essential because the RARB protein plays a key role in normal brain development. Eliminating the healthy protein would lead to symptoms similar to those seen in MCOPS12 itself (<a className="text-teal font-semibold hover:underline" href="https://www.sciencedirect.com/science/article/pii/S0301008222000326?via%3Dihub" target="_blank" rel="noreferrer">Ciancia et al. 2022</a>).
              </>}
            </p>
          </div>
        </div>
      </section>

      {/* Figure 1 */}
      <section className="container-tight py-12">
        <Reveal>
          <figure className="rounded-3xl overflow-hidden border border-border bg-card">
            <img src={asoFigure1} alt="Mechanism of antisense oligonucleotide (ASO) for allele-specific mRNA knockdown" className="w-full h-auto" loading="lazy" />
            <figcaption className="text-sm text-foreground/70 p-4 border-t border-border">
              {de ? <><strong className="text-navy">Abbildung 1:</strong> Mechanismus von ASOs für allelspezifischen mRNA knockdown.</> : <><strong className="text-navy">Figure 1:</strong> Mechanism of antisense oligonucleotide (ASO) for allele-specific mRNA knockdown.</>}
            </figcaption>
          </figure>
          <p className="text-sm text-foreground/70 mt-3">{de ? "Personalisiert" : "Personalized"}</p>
        </Reveal>
      </section>

      {/* Simon's personalized therapy */}
      <section className="container-tight pb-12">
        <h2 className="font-display text-3xl font-bold text-navy mb-6">
          {de ? "Simons personalisierte allelspezifische ASO-Therapie" : "Simon's personalized allele-specific ASO therapy"}
        </h2>
        <div className="space-y-5 text-foreground/85 leading-relaxed text-lg">
          <p>
              {de ? <>Die Entwicklung einer allelspezifischen ASO-Therapie ist von Natur aus anspruchsvoll (<a className="text-teal font-semibold hover:underline" href="https://www.mdpi.com/1999-4923/14/8/1708" target="_blank" rel="noreferrer">Hauser et al. 2022</a>). Simon trägt die pathogene <em>RARB</em>-Variante c.1159C&gt;T (p.R387C), die bei etwa 30 % aller MCOPS12-Patient:innen vorliegt und in vivo als dominant-negativ klassifiziert wurde (<a className="text-teal font-semibold hover:underline" href="https://www.biorxiv.org/content/10.64898/2026.02.20.706764v1" target="_blank" rel="noreferrer">Zinter et al. 2026</a>). Basierend auf computergestützten Analysen (in-silico-Analysen) galt das Design von ASOs, die selektiv auf diese spezifische Mutation abzielen, als nicht vielversprechend.</> : <>
The development of an allele‑specific ASO therapy is inherently challenging (<a className="text-teal font-semibold hover:underline" href="https://www.mdpi.com/1999-4923/14/8/1708" target="_blank" rel="noreferrer">Hauser et al. 2022</a>). Simon carries the pathogenic <em>RARB</em> variant c.1159C&gt;T (p.R387C), which is present in approximately 30% of all MCOPS12 patients, and characterized as dominant-negative in vivo (<a className="text-teal font-semibold hover:underline" href="https://www.biorxiv.org/content/10.64898/2026.02.20.706764v1" target="_blank" rel="noreferrer">Zinter et al. 2026</a>). Based on computational analyses, the design of an ASO that selectively targets this specific mutation was not considered promising.
              </>}
            </p>
          <p>
              {de ? <>Aus diesem Grund führten wir genetische Analysen mittels Long-Read-Sequenzierung durch, um zusätzliche Varianten auf Simons mutiertem <em>RARB</em>-Allel zu identifizieren, die als geeignetere „ASO-Andockstellen“ dienen könnten. Dieser Ansatz deckte dutzende Varianten (SNPs, Indels) auf, die exklusiv auf dem mutierten Allel vorhanden sind und somit ideale Angriffsziele für eine allelspezifische ASO-Therapie darstellen.</> : <>
Therefore, we performed advanced genetic analyses using <strong>long‑read sequencing</strong> to <strong>identify additional sequence variants on Simon's mutant <em>RARB</em> allele</strong> that could serve as more suitable ASO target sites. This approach revealed dozens of variants (SNPs, indels) that are exclusively present on the mutant allele and thus represent <strong>ideal targets for an allele‑specific ASO therapy</strong>.
              </>}
            </p>
          <p>
              {de ? <>Obwohl diese Ergebnisse sehr ermutigend sind, bedeuten sie auch, dass die daraus resultierende ASO-Therapie hochgradig auf Simon maßgeschneidert ist. Wichtig ist jedoch, dass der hier etablierte Ablauf der ASO-Entwicklung (Abbildung 2) einen robusten Leitfaden darstellt, der auf die Entwicklung personalisierter ASO-Therapien für andere Patient:innen mit MCOPS12 angewendet werden kann.</> : <>
While these results are very encouraging, they also imply that the resulting ASO therapy is highly customized to Simon. Importantly, however, the ASO development workflow established here (Figure 2) provides a robust development approach that is amenable to other patients with MCOPS12.
              </>}
            </p>
        </div>
      </section>

      {/* Figure 2 — Workflow */}
      <section className="container-wide py-12">
        <Reveal>
          <AsoWorkflowFigure lang={de ? "de" : "en"} />
        </Reveal>
      </section>

      {/* Partners */}
      <section className="container-tight pb-20">
        <div className="grid md:grid-cols-3 gap-5">
          <a href="https://hopeatrarelabs.com/" target="_blank" rel="noreferrer" className="bg-card border border-border rounded-2xl p-6 hover:border-teal hover:shadow-xl transition-all overflow-hidden break-words">
            <div className="w-12 h-12 rounded-xl bg-teal/10 text-teal flex items-center justify-center mb-3">
              <FlaskConical className="w-6 h-6" />
            </div>
            <h4 className="font-display text-lg font-bold text-navy">{de ? "Rare Labs (Alpha Rose Therapeutics)" : "RareLabs (AlphaRose Therapeutics)"}</h4>
            <p className="text-foreground/75 mt-2 text-base">
              {de ? <>Die Zielidentifikation, das ASO-Design und das Wirksamkeits-Screening wurden bei RareLabs (AlphaRose Therapeutics) durchgeführt.</> : <>
Target identification, ASO design and efficacy testing were performed at Rare Labs.
              </>}
            </p>
            <p className="text-sm text-teal font-semibold mt-3 break-all">https://hopeatrarelabs.com/</p>
          </a>

          <div className="bg-card border border-border rounded-2xl p-6 overflow-hidden break-words hover:border-teal hover:shadow-xl transition-all">
            <div className="w-12 h-12 rounded-xl bg-teal/10 text-teal flex items-center justify-center mb-3">
              <Building2 className="w-6 h-6" />
            </div>
            <h4 className="font-display text-lg font-bold text-navy">{de ? "Kooperation mit Pharmaunternehmen" : "Undisclosed pharmaceutical company"}</h4>
            <p className="text-foreground/75 mt-2 text-base">
              {de ? <>Die Entwicklung zusätzlicher ASO-Kandidaten sowie Sicherheitsprüfungen in Simons Zellmodell erfolgten in Kooperation mit einem vertraulich behandelten Pharmaunternehmen.</> : <>
Further ASO design and safety testing in Simon's cell model were conducted at an undisclosed pharmaceutical company.
              </>}
            </p>
          </div>

          <a href="https://www.hongene.com/" target="_blank" rel="noreferrer" className="bg-card border border-border rounded-2xl p-6 hover:border-teal hover:shadow-xl transition-all overflow-hidden break-words">
            <div className="w-12 h-12 rounded-xl bg-teal/10 text-teal flex items-center justify-center mb-3">
              <FlaskConical className="w-6 h-6" />
            </div>
            <h4 className="font-display text-lg font-bold text-navy">Hongene Biotech</h4>
            <p className="text-foreground/75 mt-2 text-base">
              {de ? <>Hongene Biotech führte die Produktion der ASO-Wirkstoffe für die Toxikologie-Studien durch.</> : <>
ASO drugs for toxicology studies were produced at Hongene Biotech.
              </>}
            </p>
            <p className="text-sm text-teal font-semibold mt-3 break-all">https://www.hongene.com/</p>
          </a>
        </div>
      </section>
    </>
  );
}
