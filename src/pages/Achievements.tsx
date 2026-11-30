import { FlaskConical, Building2 } from "lucide-react";
import asoFigure1 from "@/assets/research/aso-figure-1.png";
import { PageHero, HeroAccent } from "@/pages/WhoWeAre";
import { Reveal } from "@/components/site/Reveal";
import { AsoWorkflowFigure } from "@/components/site/AsoWorkflowFigure";
import type { Lang } from "@/content/site";

export default function Achievements({ lang }: { lang: Lang }) {
  const de = lang === "de";

  return (
    <>
      <PageHero
        eyebrow={de ? "Erfolge" : "Achievements"}
        title={de ? <>Simons <HeroAccent>ASO-Therapie</HeroAccent></> : <>Simon's <HeroAccent>ASO Therapy</HeroAccent></>}
        sub={de
          ? "Für Simon entwickelt. Für viele weitere MCOPS12-Kinder von Bedeutung."
          : "A customized RNA therapy for Simon — opening a path for other children with MCOPS12."}
      />

      {/* What is an ASO */}
      <section className="container-tight pb-12 pt-4">
        <h2 className="font-display text-3xl font-bold text-navy mb-6">
          {de ? "Was ist eine Antisense-Oligonukleotid (ASO)-Therapie?" : "What is an Antisense Oligonucleotide (ASO) Therapy?"}
        </h2>
        <div className="space-y-5 text-foreground/85 leading-relaxed text-lg">
          <p>
              {de ? <>Bei einer ASO-Therapie handelt es sich um eine innovative Methode zur Behandlung genetisch bedingter Erkrankungen. ASOs bestehen aus kurzen, künstlich hergestellten Erbgutbausteinen (Oligonukleotide). Man kann es sich am einfachsten wie einen winzigen Streifen Klebeband vorstellen, der an genau einem – und nur diesem einen – Ziel innerhalb einer Zelle haftet.</> : <>
ASOs are short, lab-made strands of genetic material built from the same building blocks as our own DNA and RNA. The easiest way to picture them is as a tiny, highly precise strip of tape that sticks to one — and only one — target inside a cell.
              </>}
            </p>
          <p>
              {de ? <>Dieses Ziel ist die sogenannte Boten-RNA (engl. messenger RNA, mRNA): das kurzlebige „Rezept“, dem eine Zelle folgt, um ein Protein (Eiweiß) herzustellen. Indem es sich an eine ausgewählte mRNA heftet, kann ein ASO entweder verhindern, dass ein schädliches Protein hergestellt wird, oder das Rezept so korrigieren, dass ein fehlendes Protein wieder richtig produziert wird.</> : <>
That target is messenger RNA (mRNA): the short-lived "recipe" a cell follows to make a protein. By binding to a chosen mRNA, an ASO can either stop a harmful protein from being made or correct the recipe so a missing protein works again.
              </>}
            </p>
          <p>
              {de ? <>Diese Vielseitigkeit und Präzision macht ASOs zu einer vielversprechenden Behandlungsmethode für monogenetische Erkrankungen, einschließlich seltener Krankheiten (<a className="text-teal font-semibold hover:underline" href="https://www.nature.com/articles/s43856-023-00419-1" target="_blank" rel="noreferrer">Lauffer et al. 2024</a>). Da ASOs die genetischen Informationen auf RNA-Ebene ändern und nicht die DNA selbst, ist ihre Wirkung vorübergehend – Patient:innen benötigen daher wiederholte Verabreichungen, damit der Therapieeffekt erhalten bleibt.</> : <>
This precision is what makes ASOs so promising for genetic conditions, including rare diseases (<a className="text-teal font-semibold hover:underline" href="https://www.nature.com/articles/s43856-023-00419-1" target="_blank" rel="noreferrer">Lauffer et al. 2024</a>). Because ASOs work on mRNA rather than on DNA itself, their effect is temporary - patients need repeated doses to keep the therapy effective.
              </>}
            </p>
        </div>
      </section>

      {/* How does an ASO work in MCOPS12 */}
      <section className="bg-muted/40 py-16">
        <div className="container-tight">
          <h2 className="font-display text-3xl font-bold text-navy mb-6">
          {de ? "Wie funktioniert eine ASO-Therapie bei MCOPS12?" : "How does an ASO therapy work in patients with MCOPS12?"}
        </h2>
          <div className="space-y-5 text-foreground/85 leading-relaxed text-lg">
            <p>
              {de ? <>Bei den meisten Patient:innen mit MCOPS12 ist nur eine Kopie des <em>RARB</em>-Gens verändert (mutiert), während die andere Kopie gesund ist (keine Mutation aufweist). Beide Kopien stellen mRNA her, aber nur die fehlerhafte mRNA führt dazu, dass eine schädliche Version des RARB-Proteins entsteht.</> : <>
In most patients with MCOPS12, <strong>one copy of the <em>RARB</em> gene is mutated</strong> while the <strong>other copy stays healthy</strong>. Both copies produce mRNA, but only the mutant mRNA leads to the production of a harmful version of the RARB protein.
              </>}
            </p>
            <p>
              {de ? <>Ein ASO kann so entwickelt werden, dass es ausschließlich diese fehlerhafte mRNA erkennt. Sobald es in die Zelle gelangt, verbindet es sich mit dieser mRNA wie zwei Hälften eines Reißverschlusses (Abbildung 1, Bild 2). Ein im Körper vorhandenes Protein (ein Enzym namens RNase H1) entdeckt diese ASO-mRNA Verbindung und zerstört diese – so kann das schädliche RARB Protein erst gar nicht hergestellt werden. Wissenschaftler:innen nennen diesen Vorgang „mRNA-Knockdown“ (Abbau der mRNA).</> : <>
An ASO can be designed to recognize only the faulty mRNA. Once inside the cell, it pairs with that mRNA like two halves of a zipper (Figure 1, Panel 2). A natural enzyme called RNase H1 spots this pairing and destroys the faulty mRNA — so the harmful protein never gets made. Scientists call this <strong>"mRNA knockdown"</strong>.
              </>}
            </p>
            <p>
              {de ? <>Zu beachten gilt: Das ASO muss „allelspezifisch“ sein. Das bedeutet, es darf nur die fehlerhafte mRNA-Kopie abbauen und zugleich die gesunde Kopie unangetastet lassen. Der Grund dafür ist, dass das gesunde (nicht mutierte) RARB-Protein für eine funktionale Gehirnentwicklung lebenswichtig ist. Würde man es aus Versehen ebenfalls ausschalten, würde das genau jene Krankheitssymptome verursachen, die wir eigentlich verhindern wollen (<a className="text-teal font-semibold hover:underline" href="https://www.sciencedirect.com/science/article/pii/S0301008222000326?via%3Dihub" target="_blank" rel="noreferrer">Ciancia et al. 2022</a>).</> : <>
<strong>The catch:</strong> the ASO has to be <strong>allele-specific</strong> — it must silence only the faulty copy and leave the healthy one untouched. That's because the healthy RARB protein is essential for normal brain development. Knocking it out by mistake would cause the very symptoms we're trying to prevent. (<a className="text-teal font-semibold hover:underline" href="https://www.sciencedirect.com/science/article/pii/S0301008222000326?via%3Dihub" target="_blank" rel="noreferrer">Ciancia et al. 2022</a>).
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
        </Reveal>
      </section>

      {/* Simon's personalized therapy */}
      <section className="container-tight pb-12">
        <h2 className="font-display text-3xl font-bold text-navy mb-6">
          {de ? "Simons personalisierte, allelspezifische ASO-Therapie" : "Simon's personalized allele-specific ASO therapy"}
        </h2>
        <div className="space-y-5 text-foreground/85 leading-relaxed text-lg">
          <p>
              {de ? <>Die Entwicklung einer allelspezifischen ASO-Therapie ist von Natur aus eine große wissenschaftliche Herausforderung (<a className="text-teal font-semibold hover:underline" href="https://www.mdpi.com/1999-4923/14/8/1708" target="_blank" rel="noreferrer">Hauser et al. 2022</a>).</> : <>
The development of an allele-specific ASO therapy is inherently challenging (<a className="text-teal font-semibold hover:underline" href="https://www.mdpi.com/1999-4923/14/8/1708" target="_blank" rel="noreferrer">Hauser et al. 2022</a>).
              </>}
            </p>
          <p>
              {de ? <>Simon trägt eine <em>RARB</em>-Mutation namens c.1159C&gt;T (p.R387C), die bei etwa 30 % aller MCOPS12-Patient:innen vorkommt. Leider zeigten Computersimulationen, dass ein direkter Angriff mit einem ASO auf genau diese (Punkt)Mutation bei Simon nicht zielführend wäre.</> : <>
Simon carries a <em>RARB</em> mutation called c.1159C&gt;T (p.R387C), which is shared by about 30% of MCOPS12 patients. Unfortunately, computer modeling showed that targeting this exact mutation wasn't going to work.
              </>}
            </p>
          <p>
              {de ? <>Deshalb sind wir einen anderen Weg gegangen. Mithilfe einer neuen genetischen Analysentechnik – der sogenannten Long-Read-Sequenzierung – haben wir Simons fehlerhafte <em>RARB</em>-Kopie (Allel) im Detail entschlüsselt. Dabei haben wir dutzende zusätzliche, einzigartige Mutationen entdeckt, die sich ausschließlich auf dem mutierten Allel befinden. Jede einzelne davon ist ein potenzieller Angriffspunkt für ein allelspezifisches ASO Medikament.</> : <>
So we took a different route. Using advanced genetic analyses called long-read sequencing, we mapped Simon's faulty <em>RARB</em> copy (allele) in detail — and identified dozens of additional unique markers found only on the mutant allele. Each one is a potential bullseye for an allele-specific ASO.
              </>}
            </p>
          <p>
              {de ? <>Das ist in zweierlei Hinsicht aufregend: Erstens eröffnet es einen vielversprechenden Entwicklungspfad für Simons ASO-Therapie. Zweitens dient der etablierte Arbeitsablauf (Abbildung 2) als Anleitung, um personalisierte ASO-Therapien auch für andere Kinder mit MCOPS12 zu entwickeln.</> : <>
This is exciting on two fronts. First, it opened a real path forward for Simon's ASO therapy. Second, the workflow established here (Figure 2) is a blueprint - one that can be reused to develop personalized ASO therapies for other children with MCOPS12.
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
Target identification, ASO design and efficacy testing were performed at RareLabs.
              </>}
            </p>
            <p className="text-sm text-teal font-semibold mt-3 break-all">https://hopeatrarelabs.com/</p>
          </a>

          <div className="bg-card border border-border rounded-2xl p-6 hover:border-teal hover:shadow-xl transition-all overflow-hidden break-words">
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
ASO drugs for in toxicology studies were produced at Hongene Biotech.
              </>}
            </p>
            <p className="text-sm text-teal font-semibold mt-3 break-all">https://www.hongene.com/</p>
          </a>
        </div>
      </section>
    </>
  );
}
