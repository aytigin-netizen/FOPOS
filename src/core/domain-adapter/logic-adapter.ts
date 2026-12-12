import { resolveCurriculumPackage } from "../curriculum/curriculum-resolver.ts";
import { logic2026Package } from "../../curriculum-packages/logic-2026.ts";
import {
  domainStatusFromOfficialVerification,
  type DomainAdapter,
} from "./types.ts";

// Mantık çalışma zamanı paketi 11 Aralık 2026da yazıldı (aktivasyonun 1. adımı).
// Bu adaptör 2. adımda eklendi: alan adaptörü + loader/registry kaydı.
//
// Kapı KAPALI kalır (runtime-activation.ts → logic@2026.1=disabled): paket kayıtlıdır
// ama loadPackage fırlatır, capability "disabled" döner, öğretmen ürün yüzeyi açılmaz.
// pedagogicalMapping "teacher_review": üretim içerik adaptörü (3. adım) henüz yazılmadı;
// sınav ve ders içi üretim yüzeyi açıldığında bu alan ayrıca doğrulanır.
const loadCurriculumPackage = () =>
  resolveCurriculumPackage({
    disciplineCode: "logic",
    datasetVersion: "2026.1",
  }).curriculumPackage;

export const logicDomainAdapter: DomainAdapter = Object.freeze({
  discipline: Object.freeze({ code: "logic", name: "Mantık" }),
  supportedGrades: Object.freeze([10, 11, 12]),
  readiness: Object.freeze({
    curriculumCore: domainStatusFromOfficialVerification(
      logic2026Package.manifest.verification.status,
    ),
    pedagogicalMapping: "teacher_review",
    productActivation: "disabled",
  }),
  loadCurriculumPackage,
});
