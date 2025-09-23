# Date Correlation Table

This document shows the mapping between resume source dates and the normalized timeline data format.

## Date Normalization Rules Applied

- **Display Format**: MMM YYYY – MMM YYYY (e.g., Apr 2025 – Jun 2025)
- **Ongoing Items**: MMM YYYY – Present
- **Education**: Expected: MMM YYYY (for future completion)
- **Missing Dates**: Left empty for items without specified dates

## Correlation Table

| Section | Title | Org | Parsed Start | Parsed End | Display Range | Source Text Snippet |
|---------|-------|-----|--------------|------------|---------------|-------------------|
| **Projects** | | | | | | |
| Projects | 3D Rendered Image of a Femoral Head | - | 2025-03 | 2025-05 | Mar 2025 – May 2025 | March 2025 – May 2025 |
| Projects | Rehabilitation Apparatus for Peripheral Neuropathy of the Arm | - | 2025-01 | null | Jan 2025 – Present | January 2025 – Present |
| Projects | Bioelectric Signal Processor for Motor Activity | - | 2024-10 | null | Oct 2024 – Present | October 2024 – Present |
| Projects | Orthopedic Biomaterials Research | - | 2024-09 | 2024-10 | Sep 2024 – Oct 2024 | September 2024 – October 2024 |
| Projects | Device Development Research | - | 2023-09 | 2024-05 | Sep 2023 – May 2024 | September 2023 – May 2024 |
| Projects | Proposed Alzheimer's Medication | - | null | null | (No dates) | (date not listed) |
| **Work Experience** | | | | | | |
| Work | Research Associate Intern | Tolka AI | 2025-04 | 2025-06 | Apr 2025 – Jun 2025 | April 2025 – June 2025 — Miami, FL |
| Work | Personal Trainer (Client Basis) | Independent | 2024-08 | null | Aug 2024 – Present | August 2024 – Present |
| Work | STEM Instructor (Full-Time) | Lavner Education | 2024-06 | 2024-07 | Jun 2024 – Jul 2024 | June 2024 – July 2024 |
| Work | Intern | Cordana Ecosystem | 2024-01 | 2024-08 | Jan 2024 – Aug 2024 | January 2024 – August 2024 |
| Work | First Mate | No Holds Barred Yachting | 2023-03 | 2024-01 | Mar 2023 – Jan 2024 | March 2023 – January 2024 |
| **Education** | | | | | | |
| Education | BS/MS BME (Tissues & Biomaterials) | University of Miami | 2027-05 | null | Expected: May 2027 | Expected: May 2027 |

## Sorting Order (Reverse Chronological)

1. **Present Items First** (by start date):
   - Rehabilitation Apparatus (Jan 2025 – Present)
   - Bioelectric Signal Processor (Oct 2024 – Present)
   - Personal Trainer (Aug 2024 – Present)

2. **Completed Items** (by end date):
   - 3D Rendered Image (Mar 2025 – May 2025)
   - Research Associate Intern (Apr 2025 – Jun 2025)
   - STEM Instructor (Jun 2024 – Jul 2024)
   - Orthopedic Biomaterials Research (Sep 2024 – Oct 2024)
   - Device Development Research (Sep 2023 – May 2024)
   - Intern (Jan 2024 – Aug 2024)
   - First Mate (Mar 2023 – Jan 2024)

3. **Future Items**:
   - Education (Expected: May 2027)

4. **No Dates**:
   - Proposed Alzheimer's Medication (at end of projects)

## Data Model Structure

Each timeline entry follows this structure:

```json
{
  "type": "work" | "project" | "education",
  "title": "string",
  "org": "string|null",
  "location": "string|null",
  "start": "YYYY-MM",
  "end": "YYYY-MM|null",
  "displayRange": "MMM YYYY – …",
  "summary": ["bullet", "points"],
  "tags": ["MATLAB","EMG","Arduino"],
  "links": [{"label":"Docs","href":"..."}]
}
```

## Notes

- All dates have been normalized from the resume source of truth
- Present items are marked with `end: null`
- Missing dates are marked with `start: null, end: null`
- Location information preserved for work entries where provided
- Title wording maintained exactly as provided in resume
- Sorting prioritizes present items over completed items
