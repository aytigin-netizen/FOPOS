import { resolveCurriculumPackage } from "../curriculum/curriculum-resolver.ts";
import { psychology2026Package } from "../../curriculum-packages/psychology-2026.ts";
import {
  domainStatusFromOfficialVerification,
  type DomainAdapter,
} from "./types.ts";

// Psikoloji çalışma zamanı paketi 11 Aralık 2026da yazıldı (aktivasyonun 1. adımı).
// Bu adaptör 2. adımda eklendi: alan adaptörü + loader/registry kaydı.
//
// 12 Aralık 2026 — adım 4: aktivasyon kapısı AÇILDI (runtime-activation.ts → psychology@2026.1=enabled).
// Adım 3'te yazılan üretim içeriği (production-content-approval.ts) öğretmen tarafından
// incelenip onaylandı: 30 çıktının tamamı. Bu yüzden pedagogicalMapping "official_verified",
// productActivation "enabled"; capability gerekçesi artık "ready".
const loadCurriculumPackage = () =>
  resolveCurriculumPackage({
    disciplineCode: "psychology",
    datasetVersion: "2026.1",
  }).curriculumPackage;

export const psychologyDomainAdapter: DomainAdapter = Object.freeze({
  discipline: Object.freeze({ code: "psychology", name: "Psikoloji" }),
  supportedGrades: Object.freeze([10, 11, 12]),
  readiness: Object.freeze({
    curriculumCore: domainStatusFromOfficialVerification(
      psychology2026Package.manifest.verification.status,
    ),
    pedagogicalMapping: "official_verified",
    productActivation: "enabled",
  }),
  loadCurriculumPackage,
});
