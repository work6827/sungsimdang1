# Presentation Updates - December 2024

This document summarizes all changes made to prepare the Sungsimdang Passport demo for the December 4/11 presentation.

## ✅ Completed Changes

### 1. Peak-Demand Demo Scenario (Highest Priority)

**Problem:** Every product showed ~98% availability in the default scenario, so the demo never showed the problem the system solves.

**Solution:**
- Added new "Holiday Peak – Strawberry Siru" scenario accessible from Demo Mode
- Scenario sets:
  - Date: December 11, 2024, 13:30 KST
  - Strawberry Siru inventory: 5 units (down from 35)
  - Availability: ~18% (down from 98%)
  - Scenario: Holiday demand (+40%)
  - Close sell-out time to demonstrate urgency
  - One active Bread Pass pre-created to show waitlist activation when slots fill

**How to use:**
1. Click "Demo Mode" button (top right)
2. Click "Load Holiday Peak – Strawberry Siru"
3. Navigate to Find → Strawberry Siru to see low availability
4. Demo the PREDICT → SEE → TELL flow to show how the system solves this

**Files changed:**
- `src/services/reservations.ts` - Added peak-scenario action
- `src/services/inventory.ts` - Special handling for strawberry in peak mode
- `src/App.tsx` - Added scenario toggle button
- `src/components/Site.css` - Styled scenario grid
- `src/i18n.tsx` - Added translations

---

### 2. Updated Demo Dates

**Problem:** Demo clock was fixed at November 20-21, 2026.

**Solution:**
- Changed default date to December 4, 2024
- Peak scenario uses December 11, 2024
- Dates now align with presentation schedule

**Files changed:**
- `src/services/reservations.ts` - Updated initialState date
- `src/services/forecast.ts` - Updated fallback date
- `src/services/inventory.ts` - Updated seed date logic

---

### 3. PREDICT Calculation Display

**Problem:** The demand forecast tab showed metrics but not the calculation formula.

**Solution:**
- Added interactive formula panel in Operations → Demand Forecast
- Shows: `(Next 2-hour demand + Safety stock) − (Free inventory + Pending production)`
- Displays actual numbers filled into the formula
- Shows final recommended batch quantity
- Includes "Approve and create production task" button
- Replaces static mockup slides 23-26 from the deck

**How to demo:**
1. Operations → Demand Forecast tab
2. Select Strawberry Siru
3. See formula with live numbers
4. Click "Approve" to create kitchen task
5. Kitchen Tasks tab shows the workflow: Recommended → Approved → In Production → Completed → Received by Store

**Files changed:**
- `src/components/Operations.tsx` - Added formula display panel
- `src/i18n.tsx` - Added formula translations

---

### 4. SEE Alignment with Deck

**Problem:** Site showed glasses for shelf scanning and trainee training, but the deck defines SEE as "batch completion confirmation."

**Solution:**
- Added batch completion explanation panel in Kitchen Tasks
- Shows two completion options:
  - Option 1: Smart glasses view
  - Option 2: Tablet / QR scan
- Explains the workflow: QR code confirms batch ID → Manager approval → Inventory updates
- Now the deck's PREDICT → Manager → SEE → TELL flow can be demonstrated live

**Demo flow:**
1. PREDICT: Operations → Demand Forecast → See recommendation
2. Manager: Approve production task
3. SEE: Kitchen Tasks → View batch → Complete → Confirm receipt (simulated glasses/tablet scan)
4. TELL: Return to Find page → Availability increased

**Files changed:**
- `src/components/Kitchen.tsx` - Added SEE explanation panel
- `src/i18n.tsx` - Added SEE translations

---

### 5. LLM Integration Note

**Problem:** Assistant says "Not live generative AI" but doesn't explain how it would work.

**Solution:**
- Added prominent "Planned LLM Integration" panel on Assistant page
- Shows example system prompt for Claude/Gemini integration
- Explains Dify workflow alternative (RAG → multilingual output)
- Notes Technology & MVP (25pts) and Use of AI Tools (10pts) scoring

**Content:**
```
System prompt: "You are a helpful bakery assistant. Answer only from this 
inventory data: [current state]. Be concise, multilingual (EN/KO/JA), and 
always indicate this is simulated demo data. If asked about anything outside 
bakery inventory, politely redirect to on-topic questions."
```

**Files changed:**
- `src/components/Assistant.tsx` - Added LLM integration panel
- `src/i18n.tsx` - Added LLM note translations

---

### 6. Demo Polish

**Added:**

#### a) Demo Script Page (Hidden Route)
- Access: `/demo-script`
- 10-step presentation walkthrough
- Quick access links to all demo sections
- Shows complete 5-minute demo flow from peak scenario to final dashboard
- Available in English and Korean

**To access:** Navigate to `localhost:5173/demo-script` or add link to Demo Mode panel

#### b) Scenario Selection Grid
- Two-column grid in Demo Mode panel
- Side-by-side scenario buttons:
  - "Load Saturday Demand Surge" (existing)
  - "Load Holiday Peak – Strawberry Siru" (new)
- Cleaner presentation layout

#### c) Mobile-Friendly Scenario Grid
- Stacks to single column on mobile
- Responsive CSS added to Site.css

**Files changed:**
- `src/App.tsx` - Added DemoScript component and route
- `src/components/Site.css` - Added scenario-grid styling
- `src/i18n.tsx` - Added demo script translations

---

## Demo Flow for Presentation

### 5-Minute Script:

1. **Load Peak (30s):** Demo Mode → Load Holiday Peak – Strawberry Siru
2. **Show Problem (30s):** Find → Strawberry Siru → 18% availability
3. **SEE (45s):** Operations → Inventory Monitor → Scan → Confirm 5 units
4. **PREDICT (45s):** Operations → Demand Forecast → Show formula → 6 units recommended
5. **Approve (30s):** Click "Approve and create production task"
6. **Kitchen Flow (60s):** Kitchen Tasks → Approve → Start → Complete → Confirm receipt
7. **TELL (30s):** Return to Find → Availability now ~60%
8. **Bread Pass (60s):** Reserve as Alex → Switch to Mina → Waitlist demo
9. **Assistant (30s):** Show question → LLM integration note
10. **Wrap (30s):** Dashboard → Live metrics

---

## Technical Notes

### Build Status
✅ Build succeeds with no errors
✅ TypeScript compilation clean
✅ All translations added
✅ Mobile responsive

### Browser Storage
- Peak scenario state persists in localStorage
- Reset via Demo Mode → Reset button
- Or clear storage and reload

### Date Handling
- All dates use KST (Asia/Seoul timezone)
- Demo clock advances manually (no auto-increment)
- Peak scenario pre-sets December 11, 2024, 13:30

---

## Files Changed Summary

### Core Logic
- `src/services/reservations.ts` - Peak scenario action
- `src/services/forecast.ts` - Date updates
- `src/services/inventory.ts` - Peak inventory handling

### UI Components
- `src/App.tsx` - Demo controls, demo script page
- `src/components/Operations.tsx` - Formula display
- `src/components/Kitchen.tsx` - SEE explanation
- `src/components/Assistant.tsx` - LLM integration note

### Styling
- `src/components/Site.css` - Scenario grid

### Translations
- `src/i18n.tsx` - All new strings (EN/KO)

---

## Presentation Checklist

Before presenting:
- [ ] Clear browser storage (Demo Mode → Reset)
- [ ] Verify default date shows Dec 4, 2024
- [ ] Test peak scenario load (should show Dec 11, 13:30)
- [ ] Confirm Strawberry Siru shows 18% in peak mode
- [ ] Check formula displays with correct numbers
- [ ] Review demo script at `/demo-script`
- [ ] Test mobile view on actual device (optional)

---

## Priority Achievement

✅ **#1 Peak scenario** - Fully implemented with toggle  
✅ **#2 Demo dates** - Updated to Dec 4/11  
✅ **#5 PREDICT calculation** - Formula display with Approve button  
⚠️ **#3 LLM integration** - Technical note added (actual integration would require API keys + backend)  
✅ **#4 SEE alignment** - Batch completion workflow documented  
✅ **#6 Polish** - Demo script, improved controls, mobile-ready  

---

## Future Improvements (Not Required for Presentation)

1. **Actual LLM Integration:**
   - Add Claude or Gemini API integration
   - Implement prompt engineering
   - Add rate limiting and error handling

2. **Enhanced SEE:**
   - Add actual QR code scanning simulation
   - Tablet view mockup
   - AR glasses overlay mockup

3. **Mobile App:**
   - Progressive Web App (PWA)
   - Native-like experience
   - Offline support

---

## Questions?

For technical questions or demo support:
- Review `/demo-script` for complete walkthrough
- Check Demo Mode panel for quick scenario loading
- All changes are backwards compatible with existing demo data

Good luck with the presentation! 🎉
