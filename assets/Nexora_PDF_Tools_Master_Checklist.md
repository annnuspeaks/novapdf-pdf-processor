# Nexora PDF Tools — Master Development Checklist

**Version:** 2.0  
**Last updated:** 20 October 2026  
**Budget:** ₹0 for software and AI APIs  
**Platform:** Web-first; architecture should support future Android integration  
**Current status:** Existing 5-tool MVP implemented; dashboard catalog expanded to 16 unique tools; upcoming tools intentionally on hold

> Mark items `[x]` only when completed and verified. `[~]` means implemented/partially verified or needs a focused verification pass; `[ ]` means pending or intentionally on hold. This checklist is the single source of truth.
>
> **Current scope:** Only these 5 tools are functional: Images to PDF, Merge PDFs, Split / Extract Pages, Rotate PDF Pages, and Extract Text. The dashboard lists 16 unique tools (5 active + 11 Coming Soon). Dedicated pages and backend implementations for the 11 upcoming tools are intentionally deferred. Protect PDF appears once; do not reintroduce the duplicate.

## P0 — Decisions & Documentation

- [x] **P0.1 Project-level decisions**
  - [x] P0.1.1 Finalize project name and purpose
  - [x] P0.1.2 Define MVP scope and exclusions
  - [x] P0.1.3 Confirm free/open-source-only approach; no paid APIs
  - [x] P0.1.4 Choose lightweight web-first architecture
  - [x] P0.1.5 Define future Android integration approach
  - [x] P0.1.6 Confirm 2–3 day delivery target
- [x] **P0.2 Documentation template**
  - [x] P0.2.1 Create one concise decision document per tool
  - [x] P0.2.2 Include: decision, purpose, scope, input, processing, output, technology, AI need, dependencies, limitations, acceptance criteria
- [x] **P0.3 Tool decisions**
  - [x] P0.3.1 Images to PDF
  - [x] P0.3.2 PDF to Images
  - [x] P0.3.3 Word to PDF
  - [x] P0.3.4 Excel to PDF
  - [x] P0.3.5 PowerPoint to PDF
  - [x] P0.3.6 TXT to PDF
  - [x] P0.3.7 Merge PDFs
  - [x] P0.3.8 Split PDF
  - [x] P0.3.9 Extract PDF Pages
  - [x] P0.3.10 Rotate PDF Pages
  - [x] P0.3.11 Reorder PDF Pages
  - [x] P0.3.12 Delete PDF Pages
  - [x] P0.3.13 Compress PDF
  - [x] P0.3.14 Add Page Numbers
  - [x] P0.3.15 Add Watermark
  - [x] P0.3.16 Extract Text from PDF
  - [x] P0.3.17 Extract Images from PDF
  - [x] P0.3.18 AI PDF Summarizer (optional; lightweight local model only if practical)
  - [x] P0.3.19 Chat with PDF (optional; lightweight local model only if practical)
  - [x] P0.3.20 PDF Information Extractor (optional; distinguish rule-based extraction from AI)
- [x] **P0.4 MVP priority**
  - [x] P0.4.1 Lock must-have tools for the 2–3 day release
  - [x] P0.4.2 Mark time-consuming tools as post-MVP if needed
  - [x] P0.4.3 Record unsupported hosting/runtime requirements

## P1 — Frontend Foundation

- [x] **P1.1 Setup**
  - [x] P1.1.1 Initialize frontend project
  - [x] P1.1.2 Establish folder structure
  - [x] P1.1.3 Configure routing
  - [x] P1.1.4 Configure global styles and typography
  - [x] P1.1.5 Create reusable components
- [x] **P1.2 Nexora-inspired UI**
  - [x] P1.2.1 Define color palette and design tokens
  - [x] P1.2.2 Build navbar
  - [x] P1.2.3 Build sidebar or compact navigation
  - [x] P1.2.4 Build reusable tool cards
  - [x] P1.2.5 Standardize icons, buttons, fields and cards
- [x] **P1.3 Dashboard**
  - [x] P1.3.1 Build dashboard landing page
  - [x] P1.3.2 Group tools into categories
  - [x] P1.3.3 Display approved tools as cards
  - [x] P1.3.4 Link each card to its dedicated page
  - [x] P1.3.5 Add search/filter if time permits
- [x] **P1.4 Reusable tool page**
  - [x] P1.4.1 Build dedicated tool page template
  - [x] P1.4.2 Add file picker and drag-and-drop
  - [x] P1.4.3 Add tool-specific input controls
  - [x] P1.4.4 Add process button and loading state
  - [x] P1.4.5 Show result/preview on the same page
  - [x] P1.4.6 Add direct-download button
  - [x] P1.4.7 Add validation, empty, success and error states
  - [x] P1.4.8 Add reset/clear action
  - [x] P1.4.9 Revoke temporary browser object URLs when no longer needed

## P2 — Backend Initiation

- [x] **P2.1 Setup**
  - [x] P2.1.1 Create Python virtual environment
  - [x] P2.1.2 Initialize FastAPI
  - [x] P2.1.3 Install and pin required dependencies
  - [x] P2.1.4 Configure environment settings
  - [x] P2.1.5 Establish API route and service structure
  - [x] P2.1.6 Configure CORS for development and production
  - [x] P2.1.7 Add health-check endpoint
- [x] **P2.2 File pipeline**
  - [x] P2.2.1 Implement upload handling
  - [x] P2.2.2 Validate file type and extension
  - [x] P2.2.3 Configure upload and resource limits
  - [x] P2.2.4 Use isolated temporary directories per job
  - [x] P2.2.5 Generate output files safely
  - [x] P2.2.6 Implement download endpoint and filenames
  - [x] P2.2.7 Clean up temporary input/output files
  - [x] P2.2.8 Return clear, safe API errors
- [x] **P2.3 Frontend integration — 5 active tools**
  - [x] P2.3.1 Configure API base URL for the current local setup
  - [x] P2.3.2 Connect upload and processing requests for all 5 active tools
  - [x] P2.3.3 Implement loading/error states for active tools
  - [x] P2.3.4 Show results on the tool workflow page
  - [x] P2.3.5 Implement output download flow
  - [x] P2.3.6 Test local end-to-end flow for the 5 active tools

## P3 — Individual Tool Implementation

**Shared completion rule:** processing logic → API/service integration → dedicated page integration → valid/invalid input tests → output verification → update tool decision document. Only mark a tool complete when this full path is verified.

- [~] **P3.1 Conversion tools**
  - [x] P3.1.1 Images to PDF — active; manually tested
  - [ ] P3.1.2 PDF to JPG/PNG — dashboard placeholder only; on hold
  - [ ] P3.1.3 TXT/Markdown to PDF — not implemented; on hold
  - [ ] P3.1.4 Word to PDF — not implemented; on hold
  - [ ] P3.1.5 Excel to PDF — not implemented; on hold
  - [ ] P3.1.6 PowerPoint to PDF — not implemented; on hold
  - [ ] P3.1.7 Verify/document LibreOffice or other system dependency for Office conversions
- [~] **P3.2 PDF organization tools**
  - [x] P3.2.1 Merge PDFs — active; manually tested
  - [x] P3.2.2 Split / Extract Pages — active; manually tested
  - [x] P3.2.3 Extract selected pages — supported by Split / Extract Pages workflow; manually tested
  - [x] P3.2.4 Rotate pages — active; manually tested
  - [ ] P3.2.5 Reorder pages — dashboard placeholder only; on hold
  - [ ] P3.2.6 Delete selected pages — dashboard placeholder only; on hold
- [~] **P3.3 Optimization, editing and extraction**
  - [ ] P3.3.1 Compress PDF — dashboard placeholder only; on hold
  - [ ] P3.3.2 Add page numbers — not in current 16-tool catalog; deferred
  - [ ] P3.3.3 Add watermark — not in current 16-tool catalog; deferred
  - [x] P3.3.4 Extract text — active; manually tested
  - [ ] P3.3.5 Extract images — not in current 16-tool catalog; deferred
- [ ] **P3.4 Optional AI-assisted tools — deferred**
  - [ ] P3.4.1 Evaluate a lightweight local model/runtime
  - [ ] P3.4.2 PDF summarizer
  - [ ] P3.4.3 Chat with PDF
  - [ ] P3.4.4 PDF information extractor
  - [ ] P3.4.5 Keep AI optional; no paid API or heavyweight hosted model
  - [ ] P3.4.6 If local AI is impractical, defer it and document why
  - [ ] P3.4.7 Do not label rule-based functionality as AI

### P3.5 Dashboard tool catalogue (completed)
- [x] P3.5.1 Display all 16 unique planned tool entries (5 active + 11 upcoming)
- [x] P3.5.2 Group tools into 5 categories
- [x] P3.5.3 Show active-count / Coming Soon badges
- [x] P3.5.4 Add tool search and category filters
- [x] P3.5.5 Remove duplicate Protect PDF entry
- [x] P3.5.6 Prevent upcoming cards from navigating to missing tool pages
- [x] P3.5.7 Responsive grid styling implemented (wide desktop 4 columns, desktop 3, tablet 2, mobile 1 as designed)
- [x] P3.5.8 Frontend production build passes after dashboard update
- [ ] P3.5.9 Verify search, filters, upcoming-card behaviour, and responsive breakpoints in browser

## P4 — Quality Assurance & UI Polish

- [x] **P4.1 Input validation and error handling**
  - [x] P4.1.1 Empty uploads and invalid file types tested for all 5 active tools
  - [x] P4.1.2 Corrupted PDFs tested; clear validation errors returned
  - [x] P4.1.3 Password-protected PDFs tested; unsupported-file errors returned
  - [x] P4.1.4 Invalid page values/ranges tested (including zero, negative, malformed, reversed, and out-of-range pages)
  - [x] P4.1.5 Minimum/maximum file-count cases tested (including image/PDF upper bounds)
  - [ ] P4.1.6 Large-file and request-size restriction behaviour verified — **not verified; previous large-file test was explicitly skipped**
  - [x] P4.1.7 API error messages are surfaced in the UI
- [x] **P4.2 Automated checks**
  - [x] P4.2.1 Backend test suite: 35 passed (one non-blocking StarletteDeprecationWarning)
  - [x] P4.2.2 Frontend production build passes after dashboard changes
- [x] **P4.3 Existing-tool regression pass**
  - [x] P4.3.1 Images to PDF manually tested
  - [x] P4.3.2 Merge PDFs manually tested
  - [x] P4.3.3 Split / Extract Pages manually tested
  - [x] P4.3.4 Rotate PDF manually tested
  - [x] P4.3.5 Extract Text manually tested
- [~] **P4.4 Responsive and interaction verification**
  - [ ] P4.4.1 Verify dashboard on desktop/wide desktop
  - [ ] P4.4.2 Verify tablet layout
  - [ ] P4.4.3 Verify mobile layout and touch targets
  - [ ] P4.4.4 Verify search and each category filter
  - [ ] P4.4.5 Verify upcoming cards cannot open missing routes
  - [ ] P4.4.6 Verify navigation, overflow and scrolling
  - [ ] P4.4.7 Final check of output filenames, downloaded file integrity, and cleanup behaviour

## P5 — Deployment

- [~] **P5.1 Preparation**
  - [x] P5.1.1 Create production frontend build (latest dashboard build passed)
  - [ ] P5.1.2 Configure production backend startup
  - [ ] P5.1.3 Set production API URL and allowed origins
  - [ ] P5.1.4 Document Python/system dependencies
  - [ ] P5.1.5 Verify file security and cleanup
  - [ ] P5.1.6 Check free-host file size, memory, timeout and storage limits
- [ ] **P5.2 Hosting**
  - [ ] P5.2.1 Select a suitable free frontend host
  - [ ] P5.2.2 Select a suitable free backend host, if needed
  - [ ] P5.2.3 Deploy frontend
  - [ ] P5.2.4 Deploy backend
  - [ ] P5.2.5 Configure frontend/backend connection
- [ ] **P5.3 Live verification**
  - [ ] P5.3.1 Verify dashboard and routes
  - [ ] P5.3.2 Verify uploads and processing
  - [ ] P5.3.3 Verify output and downloads
  - [ ] P5.3.4 Verify error handling and temporary-file cleanup
  - [ ] P5.3.5 Record free-host limitations

## P6 — Release & Documentation

- [ ] **P6.1 Project documentation**
  - [ ] P6.1.1 Write master README
  - [ ] P6.1.2 Document project overview and feature list
  - [ ] P6.1.3 Document technology stack and architecture
  - [ ] P6.1.4 Document prerequisites and installation
  - [ ] P6.1.5 Document frontend startup
  - [ ] P6.1.6 Document backend startup
  - [ ] P6.1.7 Document environment configuration
  - [ ] P6.1.8 Document supported formats and tool limitations
  - [ ] P6.1.9 Document AI approach and limitations
  - [ ] P6.1.10 Document deployment and known hosting constraints
- [ ] **P6.2 Tool documentation**
  - [ ] P6.2.1 Update each implemented tool's decision document
  - [ ] P6.2.2 Verify input, processing and output descriptions
  - [ ] P6.2.3 Record dependencies and limitations
  - [ ] P6.2.4 Mark deferred tools clearly
- [ ] **P6.3 Release**
  - [ ] P6.3.1 Run final regression test
  - [ ] P6.3.2 Complete final UI review
  - [ ] P6.3.3 Remove temporary files and unused code
  - [ ] P6.3.4 Verify `.gitignore` and secret handling
  - [ ] P6.3.5 Tag release version
  - [ ] P6.3.6 Record live URL
  - [ ] P6.3.7 Record future Android integration notes

## Current Work Queue

1. [ ] Complete dashboard browser checks: search, all category filters, upcoming cards, and responsive breakpoints.
2. [ ] Verify request-size / large-file restrictions; do not mark this passed until tested.
3. [ ] Reconfirm downloaded output integrity and temporary-file cleanup for the active tools.
4. [ ] Review Git status and commit the dashboard/catalog changes.
5. [ ] When ready for release, complete production configuration, hosting, live verification, README and release tasks.
6. [ ] Keep the 11 upcoming tools on hold until explicitly prioritized; do not create their dedicated pages or APIs yet.

## Master Status

| Phase | Name | Status |
|---|---|---|
| P0 | Decisions & Documentation | Complete (original tool decisions documented) |
| P1 | Frontend Foundation | Complete for current MVP and dashboard catalogue |
| P2 | Backend Initiation & active-tool integration | Complete for the 5 active tools |
| P3 | Individual Tool Implementation | 5 tools complete; other tools deferred/on hold |
| P4 | Quality Assurance & UI Polish | Core tests/build/regression complete; browser responsive checks and large-file verification pending |
| P5 | Deployment | Not started; local production build is complete |
| P6 | Release & Documentation | Pending |

**Current phase:** P4 — Quality Assurance & UI Polish (verification only; do not expand tool scope yet).  
**Completed functional tools:** Images to PDF; Merge PDFs; Split / Extract Pages; Rotate PDF Pages; Extract Text.  
**Dashboard catalogue:** 16 unique tools total — 5 active, 11 Coming Soon. Protect PDF appears once.  
**On hold:** Dedicated pages, APIs and processing logic for all 11 upcoming tools.  
**Known unverified item:** Large-file/request-size restrictions (P4.1.6).  
**Release rule:** A tool is complete only after processing, UI integration, input/error testing, output validation and download have been tested. Do not mark deployment or live verification complete until it has actually occurred.
