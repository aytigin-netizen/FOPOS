import { downloadBlob, safeFileName } from "../../core/file-download.ts";
import { cleanCurriculumText, formatCurriculumList } from "../../core/curriculum-text.ts";
import {
  generateApprovedDocument,
  toApprovedGenerationDecision,
  type ApprovedGenerationDecision,
  type GenerationProvenance,
} from "../../core/opus-generation-bridge.ts";
import type { PlanMeta, PlanResult } from "../lesson-studio/lesson-engine";

const QUIET_PROFILE = "Katılım desteği gerekli";
const SUPPORT_PROFILE = "Kavramsal destek gerekli";

export async function buildDailyPlanArtifact(
  result: PlanResult,
  meta: PlanMeta,
  subjectName: string,
  generationDecision: ApprovedGenerationDecision,
) {
  // Approval provenance stays in the generation bridge and archive, not on paper.
  void generationDecision;
  const {
    AlignmentType,
    BorderStyle,
    Document,
    HeadingLevel,
    Packer,
    PageOrientation,
    Paragraph,
    ShadingType,
    Table,
    TableCell,
    TableRow,
    TextRun,
    WidthType,
  } = await import("docx");

  const border = { style: BorderStyle.SINGLE, size: 1, color: "CBD5E1" };
  const headerCell = (text: string, width: number) =>
    new TableCell({
      width: { size: width, type: WidthType.PERCENTAGE },
      shading: { type: ShadingType.CLEAR, fill: "E8EEF5" },
      borders: { top: border, bottom: border, left: border, right: border },
      children: [
        new Paragraph({
          children: [new TextRun({ text, bold: true, color: "0B2545", size: 18 })],
        }),
      ],
    });
  const bodyCell = (text: string, width: number) =>
    new TableCell({
      width: { size: width, type: WidthType.PERCENTAGE },
      borders: { top: border, bottom: border, left: border, right: border },
      children: [
        new Paragraph({ children: [new TextRun({ text, size: 17 })] }),
      ],
    });

  const differentiationCell = (label: string, text: string) =>
    new TableCell({
      width: { size: 50, type: WidthType.PERCENTAGE },
      margins: { top: 120, bottom: 120, left: 140, right: 140 },
      shading: { type: ShadingType.CLEAR, fill: "F8FAFC" },
      borders: { top: border, bottom: border, left: border, right: border },
      children: [
        new Paragraph({
          spacing: { after: 70 },
          children: [new TextRun({ text: label, bold: true, color: "0B2545", size: 19 })],
        }),
        new Paragraph({
          spacing: { line: 240 },
          children: [new TextRun({ text: cleanCurriculumText(text), size: 19 })],
        }),
      ],
    });

  const timelineRows = [
    new TableRow({
      tableHeader: true,
      children: [
        headerCell("Aşama", 15),
        headerCell("Süre", 9),
        headerCell("Öğretmen eylemi", 28),
        headerCell("Öğrenci eylemi", 28),
        headerCell("Öğrenme kanıtı", 20),
      ],
    }),
    ...result.phases.map(
      (phase) =>
        new TableRow({
          cantSplit: true,
          children: [
            bodyCell(phase.label, 15),
            bodyCell(`${phase.duration} dk`, 9),
            bodyCell(phase.facilitator, 28),
            bodyCell(phase.learner, 28),
            bodyCell(phase.evidence, 20),
          ],
        }),
    ),
  ];

  const formalRows = [
    ["Dersin Adı", subjectName],
    ["Sınıf", `${result.unit.grade}`],
    ["Ders Tarihi", meta.date || ".... / .... / ........"],
    ["Ders Saati", "2 ders saati (80 dakika)"],
    ["Ünite", result.unit.name],
    ["Konu", result.week.focus],
    [
      "Öğrenme Çıktısı",
      `${result.outcome.code} — ${result.outcome.description}`,
    ],
    [
      "Süreç Bileşenleri",
      result.outcome.processComponents.map(component => component.step).join(", "),
    ],
    [
      "Öğrenme Çıktısı Açıklaması",
      `Öğrencinin ${result.week.focus.toLocaleLowerCase("tr-TR")} odağında kavramları ayırt etmesi, görüşleri gerekçeleriyle değerlendirmesi ve alana ilişkin gerekçeli bir ürün ortaya koyması sağlanır.`,
    ],
    ["Yöntem ve Teknikler", result.decision.methods.join(", ")],
    [
      "Araç ve Gereçler",
      "Ders kitabı, alan metni, akıllı tahta, kavram/argüman kartları, öğrenci çalışma kâğıdı",
    ],
    [
      "Ölçme ve Değerlendirme",
      `Süreç gözlemi, akran geri bildirimi, ${result.phases
        .map((p) => p.evidence)
        .slice(-3)
        .join(", ")}`,
    ],
    ["Belirli Gün ve Haftalar", meta.specialDays || "—"],
    [
      "TYMM Becerileri ve Değerler",
      [
        `Alan Becerileri: ${formatCurriculumList(result.unit.competencyFramework.fieldSkills)}`,
        `Kavramsal Beceriler: ${formatCurriculumList(result.unit.competencyFramework.conceptualSkills)}`,
        `Eğilimler: ${formatCurriculumList(result.unit.competencyFramework.tendencies)}`,
        `Sosyal-Duygusal Öğrenme Becerileri: ${formatCurriculumList(result.unit.competencyFramework.socialEmotionalLearning)}`,
        `Değerler: ${formatCurriculumList(result.unit.competencyFramework.values)}`,
        `Okuryazarlık Becerileri: ${formatCurriculumList(result.unit.competencyFramework.literacy)}`,
        `Disiplinler Arası İlişkiler: ${formatCurriculumList(result.unit.competencyFramework.interdisciplinaryRelations)}`,
        `Beceriler Arası İlişkiler: ${formatCurriculumList(result.unit.competencyFramework.interSkillRelations)}`,
      ].join(" • "),
    ],
    [
      "İçerik Çerçevesi ve Anahtar Kavramlar",
      `İçerik: ${formatCurriculumList(result.unit.contentFramework)} • Anahtar Kavramlar: ${formatCurriculumList(result.unit.keywords)}`,
    ],
  ];

  const doc = new Document({
    creator: "FOPOS v47 Professional Edition",
    title: `${result.unit.name} — ${result.week.number}. Hafta Ders Planı`,
    description: "Etkin TYMM müfredat paketiyle uyumlu FOPOS ders planı",
    sections: [
      {
        properties: {
          page: {
            size: { orientation: PageOrientation.LANDSCAPE },
            margin: { top: 720, right: 720, bottom: 720, left: 720 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `${meta.academicYear} EĞİTİM-ÖĞRETİM YILI${meta.school.trim() ? ` • ${meta.school.trim().toLocaleUpperCase("tr-TR")}` : ""}`,
                bold: true,
                color: "0B2545",
                size: 20,
              }),
            ],
            spacing: { after: 180 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `${result.unit.grade}. SINIF ${subjectName.toLocaleUpperCase("tr-TR")} DERSİ GÜNLÜK PLANI`,
                bold: true,
                color: "0B2545",
                size: 26,
              }),
            ],
            spacing: { after: 80 },
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `${result.unit.grade}. Sınıf • 80 Dakika`,
                color: "64748B",
                size: 18,
              }),
            ],
            spacing: { after: 300 },
          }),
          new Paragraph({
            text: "Plan Bilgileri",
            heading: HeadingLevel.HEADING_1,
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: formalRows.map(
              ([label, value]) =>
                new TableRow({
                  children: [headerCell(label, 25), bodyCell(value, 75)],
                }),
            ),
          }),
          new Paragraph({
            text: "Pedagojik Karar",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Makro strateji: ", bold: true }),
              new TextRun(result.decision.strategy),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Yöntemler: ", bold: true }),
              new TextRun(result.decision.methods.join(" • ")),
            ],
          }),
          new Paragraph({
            text: result.decision.rationale,
            spacing: { after: 180 },
          }),
          new Paragraph({
            text: "Pedagojik Riskler ve Önlemler",
            heading: HeadingLevel.HEADING_2,
          }),
          ...result.decision.risks.map(risk => new Paragraph({
            bullet: { level: 0 },
            children: [
              new TextRun({ text: `${risk.title}: `, bold: true }),
              new TextRun(risk.response),
            ],
          })),
          new Paragraph({
            text: "Öğrenmeye Hazırlık",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({ text: "Temel kabuller: ", bold: true }),
              new TextRun(cleanCurriculumText(result.unit.learningTeachingExperiences.basicAssumptions)),
              new TextRun({ text: " • Ön değerlendirme: ", bold: true }),
              new TextRun(cleanCurriculumText(result.unit.learningTeachingExperiences.preAssessment)),
              new TextRun({ text: " • Köprü kurma: ", bold: true }),
              new TextRun(cleanCurriculumText(result.unit.learningTeachingExperiences.bridging)),
            ],
          }),
          new Paragraph({
            text: "Resmî Programdaki Öğrenme Kanıtları",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: result.evidenceProvenance.officialProgramEvidence
              ? cleanCurriculumText(result.evidenceProvenance.officialProgramEvidence)
              : "Seçili ünite için veri setinde ayrı bir resmî öğrenme kanıtı kaydı bulunmuyor. Bu alan boş bırakılmıştır; FOPOS önerileri resmî kanıt yerine kullanılmamıştır.",
            spacing: { after: 160 },
          }),
          new Paragraph({
            text: "FOPOS Pedagojik Kanıt Önerileri",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: cleanCurriculumText(result.evidenceProvenance.foposPedagogicalEvidence),
            spacing: { after: 160 },
          }),
          new Paragraph({
            text: "Haftalık Ders Akışında Önerilen Kanıtlar (FOPOS)",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: "Aşağıdaki kanıtlar seçilen hafta ve ders aşamalarına göre FOPOS tarafından önerilmiştir; resmî programda tanımlanmış öğrenme kanıtı olarak değerlendirilmemelidir.",
            spacing: { after: 100 },
          }),
          ...result.evidenceProvenance.weeklyPhaseEvidence.map((item) =>
            new Paragraph({
              bullet: { level: 0 },
              children: [
                new TextRun({ text: `${item.phaseLabel}: `, bold: true }),
                new TextRun(cleanCurriculumText(item.evidence)),
                new TextRun({ text: " [FOPOS pedagojik önerisi]", italics: true, color: "64748B" }),
              ],
              spacing: { after: 60 },
            }),
          ),
          new Paragraph({
            text: "Süreç Bileşenlerine Dayalı Biçimlendirici Değerlendirme",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            text: "Aşağıdaki değerlendirme adımları seçilen öğrenme çıktısının resmî süreç bileşenlerinden türetilmiştir. Bunlar günlük ders içinde öğrenmeyi izlemek ve öğretim kararını düzenlemek içindir; performans görevi puanlama rubriği değildir.",
            spacing: { after: 160 },
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                tableHeader: true,
                children: [
                  headerCell("Süreç bileşeni", 22),
                  headerCell("Kanıt ve araç", 23),
                  headerCell("Öğretmen sorusu", 22),
                  headerCell("Başarı göstergesi", 18),
                  headerCell("Geri bildirim / sonraki adım", 15),
                ],
              }),
              ...result.formativeAssessment.map((step) => new TableRow({
                cantSplit: true,
                children: [
                  bodyCell(`${step.processStep}) ${step.processDescription}`, 22),
                  bodyCell(`${step.evidence} • ${step.tool}`, 23),
                  bodyCell(step.teacherPrompt, 22),
                  bodyCell(step.successIndicator, 18),
                  bodyCell(step.feedbackAction, 15),
                ],
              })),
            ],
          }),
          new Paragraph({
            text: "80 Dakikalık Ders Akışı",
            heading: HeadingLevel.HEADING_1,
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: timelineRows,
          }),
          new Paragraph({
            text: "Farklılaştırma ve Günlük Hayatla Bağlantı",
            heading: HeadingLevel.HEADING_1,
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                cantSplit: true,
                children: [
                  differentiationCell(
                    "Ders içi uyarlama",
                    result.profile === QUIET_PROFILE
                      ? "Düşün-eşleş-paylaş, yazılı katılım ve sıra ile söz alma kullanılır."
                      : result.profile === SUPPORT_PROFILE
                        ? "Kavram kartları, görsel şemalar, somut örnekler ve cümle başlatıcıları kullanılır."
                        : "Görsel, işitsel ve uygulamalı görevler dengeli biçimde kullanılır.",
                  ),
                  differentiationCell("Zenginleştirme", result.unit.differentiation.enrichment),
                ],
              }),
              new TableRow({
                cantSplit: true,
                children: [
                  differentiationCell("Destekleme", result.unit.differentiation.support),
                  differentiationCell("Günlük hayatla bağlantı", result.unit.application),
                ],
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 160 },
            children: [
              new TextRun({
                text: "Yetkili onay tarihi / İmza: .... / .... / ........",
                bold: true,
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  bodyCell(
                    `${meta.teacher}\nDers Öğretmeni\nTarih / İmza:`,
                    50,
                  ),
                  bodyCell(
                    `${meta.principal}\nOkul Müdürü\nOnay tarihi / İmza:`,
                    50,
                  ),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  return {
    blob,
    fileName: safeFileName(
      [
        "FOPOS",
        result.unit.grade,
        "Sinif",
        result.unit.code,
        "Hafta",
        result.week.number,
        "Gunluk_Plani",
      ],
      "docx",
    ),
  };
}

export async function exportDailyPlan(
  result: PlanResult,
  meta: PlanMeta,
  subjectName: string,
  persistProvenance?: (provenance: GenerationProvenance) => Promise<void>,
): Promise<GenerationProvenance> {
  const decision = toApprovedGenerationDecision(result.pedagogicalRecord);
  const generated = await generateApprovedDocument(
    decision,
    {
      id: `${result.product.productId}:daily-plan`,
      decisionId: decision.id,
      documentType: "daily-plan",
    },
    async (approvedDecision) =>
      buildDailyPlanArtifact(result, meta, subjectName, approvedDecision),
  );
  if (persistProvenance) await persistProvenance(generated.provenance);
  downloadBlob(generated.artifact.blob, generated.artifact.fileName);
  return generated.provenance;
}
