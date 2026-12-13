# Daily plan DOCX visual render checks

The daily-plan layout contract tests inspect the DOCX/OOXML package. This companion check adds a real office-rendering pass as a real office-rendering pass for the generated documents.

## CI flow

1. Install LibreOffice Writer, Poppler utilities, and Liberation fonts on the Ubuntu runner.
2. Generate one real daily-plan DOCX for each supported program (philosophy, psychology, logic, sociology) through `buildDailyPlanArtifact`.
3. Convert each DOCX to PDF with headless LibreOffice.
4. Check that the PDF contains the expected major sections and no more than three landscape pages.
5. Read word bounding boxes with `pdftotext -bbox` and fail if any extracted word falls outside its PDF page bounds.
6. Render each PDF page to PNG at 110 DPI with `pdftoppm` and verify that exactly one preview exists per PDF page.
7. Upload DOCX, PDF, and PNG previews as the `fopos-daily-plan-docx-visual-previews` Actions artifact for seven days.

Run locally on a machine with LibreOffice Writer and Poppler installed:

```bash
npm run test:docx-visual
```

## What this does and does not prove

This is a rendering and page-boundary regression check. It catches failed office conversion, missing extracted sections, unexpectedly large page counts, and text placed outside the PDF page canvas. The PNGs provide a reviewable rendering of every page.

It does **not** automatically judge typography, visual balance, overlapping text, widows/orphans, or whether a table is aesthetically readable. Those still require inspection of the uploaded page previews. The daily-plan export uses landscape A4 with compact margins to give its five-column assessment and timeline tables usable width. The check must not be described as full visual-diff or pixel-perfect validation.
