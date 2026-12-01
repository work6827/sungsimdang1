# Quick Start Guide - Presentation Demo

## Before You Present

1. **Start the server:**
   ```bash
   npm run dev
   ```
   Opens at http://localhost:5173

2. **Reset everything:**
   - Click "Demo Mode" (top right)
   - Click "Reset" button
   - This clears all previous demo data

3. **Review the script:**
   - Navigate to http://localhost:5173/demo-script
   - Follow the 10-step walkthrough

---

## The 5-Minute Demo

### Setup (Before audience arrives):
```
1. Open http://localhost:5173
2. Demo Mode → Reset
3. Keep /demo-script open in another tab for reference
```

### Live Demo Steps:

#### 1. Show the Problem (1 minute)
```
• Click "Demo Mode"
• Click "Load Holiday Peak – Strawberry Siru"
• Notice clock jumps to Dec 11, 13:30
• Click "Find" (sidebar)
• Search or scroll to "Strawberry Siru"
• Point out: 18% availability, sell-out time close
```

**Say:** "Without demand prediction, this popular item is about to sell out, disappointing customers."

#### 2. SEE - Confirm Inventory (1 minute)
```
• Click "Operations Center" (sidebar or Demo Mode link)
• Select "Inventory Monitor" tab
• Product: Strawberry Siru (may already be selected)
• Click "Simulate shelf scan"
• Watch the scan animation
• Numbers populate: 5 visible units
• Click "Confirm and update inventory"
```

**Say:** "Staff wearing smart glasses scan the shelf. AI detects 5 units. Manager confirms."

#### 3. PREDICT - Calculate Need (1 minute)
```
• Click "Demand Forecast" tab
• Scroll down to "PREDICT · BATCH CALCULATION" panel
• Point out the formula with real numbers:
  (4 + 2) − (5 + 0) = 6 units recommended
• Click "Approve and create production task"
```

**Say:** "The system calculates: 2-hour demand plus safety stock, minus current inventory. It recommends a 6-unit batch."

#### 4. Production Workflow (1 minute)
```
• Click "Kitchen Tasks" tab
• See the new task in "Recommended" column
• Click "Approve production" on the task card
• Click "Start production"
• Click "Demo: advance to completion" (skips wait time)
• Click "Complete production"
• Click "Confirm Store Receipt"
• Toast message: "Sellable stock and forecasts updated"
```

**Say:** "Manager approves, baker produces, completion is confirmed with a QR scan, and inventory updates instantly."

#### 5. TELL - Show Results (1 minute)
```
• Click "Find" (sidebar)
• Find "Strawberry Siru" again
• Point out: Availability jumped to ~60%
• Expected sell-out time extended
• Click "Get Bread Pass"
```

**Say:** "Now customers see improved availability and can reserve with confidence."

#### 6. Bread Pass + Waitlist Demo (Optional, 1 minute)
```
• Select Strawberry Siru, Main Store, today, 14:00
• Click "Reserve demo pass"
• Demo Mode → Switch visitor to "Mina"
• Same product/store/time
• Click "Slot full? Join waitlist"
• Demo Mode → Switch back to "Alex"
• Find your pass, click "Demo: expire"
• Demo Mode → Switch to "Mina"
• See "Assigned" in waitlist
```

**Say:** "Fair access with waitlist auto-assignment when passes are released."

#### 7. Wrap-Up (30 seconds)
```
• Click "Assistant" (bottom right bubble)
• Or use sidebar → "Bakery assistant"
• Show the LLM integration note
• Click "Business platform" (sidebar)
• Click "Dashboard"
• Point out live metrics
```

**Say:** "The assistant would use Claude or Gemini to answer multilingual questions. The dashboard shows all activity updating in real-time."

---

## Quick Recovery Tips

**If you get lost:**
- Press `Ctrl+Shift+I` (or `Cmd+Option+I` on Mac) to open browser console
- Check for red errors
- Or just click "Demo Mode → Reset" and start over

**If a button is disabled:**
- Check the demo clock time (Demo Mode panel)
- Some actions require specific times or states
- Try advancing time with "+30 min" button

**If availability doesn't change:**
- Make sure you clicked "Confirm Store Receipt" in Kitchen Tasks
- Return to Find page (may need to refresh or change product and back)

---

## Key Routes for Demo

| Page | URL | Purpose |
|------|-----|---------|
| Demo Script | `/demo-script` | Full walkthrough |
| Find | `/find?product=strawberry` | Show availability |
| Operations | `/operations` | SEE + PREDICT |
| Kitchen | `/operations?tab=kitchen` | Production flow |
| Forecast | `/operations?tab=demand` | Formula display |
| Passes | `/passes` | Bread Pass demo |
| Assistant | `/assistant` | LLM integration note |
| Dashboard | `/dashboard` | Live metrics |
| Business | `/business` | Tenant platform |

---

## Presentation Tips

1. **Practice the scenario toggle**
   - "Load Holiday Peak – Strawberry Siru" is the key button
   - It resets everything to the perfect demo state

2. **Have the formula slide ready**
   - Operations → Demand Forecast → Scroll to green panel
   - This replaces your static slides 23-26

3. **Show the deck alignment**
   - Point out "PREDICT → Manager → SEE → TELL" in Kitchen Tasks
   - The batch completion note connects to your deck's SEE definition

4. **Mobile fallback**
   - If presenting from a phone, focus on visitor flows
   - Operations may be harder to demo on small screens

5. **Time management**
   - Peak scenario: 30s
   - SEE: 60s
   - PREDICT: 60s
   - Workflow: 60s
   - Results: 30s
   - Total: 4 min (1 min buffer)

---

## Troubleshooting

### "No strawberry scenario shown"
- You need to click "Load Holiday Peak – Strawberry Siru" in Demo Mode
- Default state shows normal availability (~98%)

### "Approve button is disabled"
- Check if recommended quantity is 0
- May need to adjust demo clock time
- Or inventory might already be sufficient

### "Kitchen task won't advance"
- Some steps require time to pass
- Use "Demo: advance to completion" buttons
- Or Demo Mode → "+30 min" or "+1 hour"

### "Toast messages in Korean"
- Site language follows last setting
- Click "ENG" / "KR" toggle in top bar
- Settings persist in browser

---

## After the Demo

**To share with class:**
- Build static version: `npm run build`
- Deploy `dist/` folder to any static host
- Or share GitHub repo URL

**To show code:**
- Key files are in `src/services/` for logic
- `src/components/` for UI
- All changes documented in `PRESENTATION_UPDATES.md`

---

Good luck! 🍞✨
