export type ExamQuestionForDiversity = {
  text: string;
  passage?: string;
  booklet?: 'A' | 'B' | string;
};

export type ExamRepetitionIssue = {
  booklet: string;
  firstIndex: number;
  secondIndex: number;
  family: string;
  reason: string;
};

const stopWords = new Set([
  've', 'veya', 'ile', 'bir', 'bu', 'şu', 'o', 'için', 'göre', 'olarak',
  'metindeki', 'metne', 'durumdaki', 'durumdan', 'açıklayınız', 'belirtiniz',
  'yazınız', 'yapınız', 'ediniz', 'değerlendiriniz', 'kendi', 'cümlelerinizle',
  'hangi', 'nasıl', 'neden', 'ne', 'bakımından', 'açısından', 'üzerinden',
]);

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('tr-TR')
    .replace(/[’‘]/g, "'")
    .replace(/[“”"]/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stemTokens(question: ExamQuestionForDiversity): Set<string> {
  let text = question.text ?? '';
  const passage = question.passage?.trim();
  if (passage) text = text.replace(passage, ' ');
  return new Set(normalize(text).split(' ').filter(token => token.length > 2 && !stopWords.has(token)));
}

function intentFamily(text: string): string | null {
  const value = normalize(text);

  // Aynı üst düzey düşünme işlemini farklı fiillerle isteyen kökleri birlikte yakalar.
  if (
    /(?:felsefi|araştırma|okuma|yeni)?\s*soru\s+(?:yaz|oluştur|kur|belirt)/u.test(value) ||
    /soru\s+biçiminde\s+belirt/u.test(value)
  ) return 'felsefi-soru-kurma';

  if (
    /argüman/u.test(value) &&
    /(?:öncül|sonuç|akıl yürütme|taslağ)/u.test(value) &&
    /(?:çözümle|karşılaştır|ayır|değerlendir|ilişki)/u.test(value)
  ) return 'argüman-çözümleme';

  if (
    /(?:iki|üç|farklı)\s+görüş/u.test(value) &&
    /karşılaştır/u.test(value)
  ) return 'görüş-karşılaştırma';

  if (
    /örtük öncül|gizli öncül/u.test(value)
  ) return 'örtük-öncül-çözümleme';

  return null;
}

function overlapRatio(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let shared = 0;
  for (const token of a) if (b.has(token)) shared += 1;
  return shared / Math.min(a.size, b.size);
}

/**
 * Checks repetition inside one booklet only. A/B are parallel forms and are
 * intentionally equivalent, so comparing across booklets would be incorrect.
 * Shared passages are excluded; only the actual task stem is evaluated.
 */
export function findExamQuestionRepetitions(
  questions: readonly ExamQuestionForDiversity[],
): ExamRepetitionIssue[] {
  const issues: ExamRepetitionIssue[] = [];
  const byBooklet = new Map<string, Array<{ index: number; question: ExamQuestionForDiversity }>>();
  questions.forEach((question, index) => {
    const booklet = question.booklet ?? 'A';
    const group = byBooklet.get(booklet) ?? [];
    group.push({ index, question });
    byBooklet.set(booklet, group);
  });

  for (const [booklet, group] of byBooklet) {
    for (let i = 0; i < group.length; i += 1) {
      for (let j = i + 1; j < group.length; j += 1) {
        const first = group[i];
        const second = group[j];
        const firstFamily = intentFamily(first.question.text);
        const secondFamily = intentFamily(second.question.text);
        if (firstFamily && firstFamily === secondFamily) {
          issues.push({
            booklet,
            firstIndex: first.index,
            secondIndex: second.index,
            family: firstFamily,
            reason: 'Aynı temel düşünme işlemi iki ayrı soruda yeniden isteniyor.',
          });
          continue;
        }
        const similarity = overlapRatio(stemTokens(first.question), stemTokens(second.question));
        if (similarity >= 0.78) {
          issues.push({
            booklet,
            firstIndex: first.index,
            secondIndex: second.index,
            family: 'yakın-kök',
            reason: 'Soru kökleri, ortak kaynak metin çıkarıldığında da büyük ölçüde örtüşüyor.',
          });
        }
      }
    }
  }
  return issues;
}

export function assertNoExamQuestionRepetitions(
  questions: readonly ExamQuestionForDiversity[],
): void {
  const issues = findExamQuestionRepetitions(questions);
  if (!issues.length) return;
  const details = issues
    .map(issue => `${issue.booklet} kitapçığı ${issue.firstIndex + 1}. ve ${issue.secondIndex + 1}. sorular (${issue.family})`)
    .join('; ');
  throw new Error(`Sınavda tekrar eden soru mantığı bulundu: ${details}. Soruları yeniden tasarlayın veya kapsamı değiştirin.`);
}
