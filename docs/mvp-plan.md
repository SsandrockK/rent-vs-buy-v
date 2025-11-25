# Rent vs. Buy MVP - Minimum Viable Product Plan

## MVP Philosophy

Build the **smallest possible version** that delivers genuine value: accurate financial comparison with one delightful element that makes users want to share it. No fluff, just the core decision-support tool that works.

---

## MVP Scope: What's In

### Core Value Proposition
**"Get a clear, accurate rent vs. buy comparison in 5 minutes with beautiful visualizations"**

### Essential Features Only

#### 1. **Simple Input Flow (3 screens)**

**Screen 1: Location & Basics**
- Location selector (top 50 metro areas)
- Current monthly rent
- Target home price
- Annual income (for tax calculations)
- Down payment saved

**Screen 2: Key Assumptions**
- Expected years in home (CRITICAL - prominently featured)
- Mortgage rate (auto-populated, editable)
- Home appreciation rate (auto-populated, editable)
- Investment return rate (default 7%, editable)
- Property tax rate (auto-populated by location)
- Just 5-6 key variables, not the full 15+

**Screen 3: Results**
- Side-by-side comparison
- Primary visualization
- Clear recommendation

#### 2. **Accurate Financial Engine**

**Buy Scenario:**
- Monthly mortgage payment (P&I)
- Property taxes
- Home insurance (1% of home value annually)
- Maintenance (1% of home value annually)
- Equity buildup over time
- Home appreciation
- Transaction costs (3% buy, 7% sell)
- Tax benefits (mortgage interest deduction)
- Opportunity cost of down payment

**Rent Scenario:**
- Monthly rent with 3% annual increases
- Renter's insurance ($200/year)
- Down payment invested at market rate
- Monthly difference invested (if renting is cheaper)

**Comparison:**
- Net worth in each scenario at 5, 10, 15 years
- Break-even timeline
- Monthly cost comparison

#### 3. **One Delightful Feature: Interactive Net Worth Chart** ⭐

This is our "wow" moment:
- Beautiful, animated line chart showing net worth over time
- TWO interactive elements:
  1. **Draggable timeline slider** - scrub through years 1-20
  2. **Live "what-if" sliders** for 3 key variables:
     - Home appreciation rate (-2% to +8%)
     - Years you'll stay (1-20 years)
     - Investment return (3-10%)
- Chart animates in real-time as you adjust
- Smooth animations with Framer Motion
- Break-even point highlighted with annotation
- Crossover point celebration (confetti!) when sliders cross

**Why this is delightful:**
- Tactile, interactive exploration
- Immediate visual feedback
- Helps users understand sensitivity
- Feels like a premium tool
- Shareable "aha!" moments

#### 4. **Clear Recommendation**
- Simple verdict: "Based on your inputs, [RENTING/BUYING] comes out ahead by $XX,XXX after Y years"
- Confidence indicator (High/Medium/Low based on how close it is)
- Top 3 reasons for the recommendation
- Break-even timeline callout
- One critical "however..." caveat

---

## MVP Scope: What's Out (Save for V2)

❌ Time investment calculator (unique but adds complexity)
❌ Lifestyle factors questionnaire
❌ Progressive disclosure / "learn more" sections (just inline tooltips)
❌ Sensitivity tornado charts
❌ Multiple scenarios comparison
❌ Save/email functionality
❌ Detailed cost breakdowns (just summary)
❌ Advanced assumptions (HOA, PMI, etc.)
❌ Mobile-specific optimizations (responsive is fine)
❌ Extensive educational content

---

## MVP Implementation Plan

### Phase 1: Setup & Foundation (Day 1)
**Time: 4-6 hours**

1. Initialize Vite + React + TypeScript
2. Install dependencies:
   - Tailwind CSS
   - Recharts
   - Framer Motion
   - Zustand (or just useState for MVP)
3. Set up basic folder structure (simplified)
4. Create type definitions
5. Add metro area data (just 10 major metros for MVP)

**Deliverable:** Working dev environment

---

### Phase 2: Calculation Engine (Day 1-2)
**Time: 6-8 hours**

1. **Core calculations** (pure functions with tests)
   - Mortgage payment formula
   - Amortization schedule
   - Investment growth
   - Tax benefit calculation
   - Net worth comparison

2. **Test against known scenarios**
   - Cross-reference with NYT calculator
   - Verify accuracy

3. **Create calculation hook**
   - `useRentVsBuyCalculation(inputs)`
   - Returns: monthly costs, net worth array, break-even point, recommendation

**Deliverable:** Tested calculation engine

---

### Phase 3: Basic UI Components (Day 2)
**Time: 4-5 hours**

1. **Simple component library**
   - `Input` - text/number input with label
   - `Select` - dropdown for location
   - `Button` - primary CTA
   - `Card` - content container
   - `MetricCard` - display key numbers

2. **Styling with Tailwind**
   - Clean, modern design
   - Consistent spacing
   - Simple color palette (blue primary, green/red for comparison)

**Deliverable:** Reusable UI components

---

### Phase 4: Input Screens (Day 3)
**Time: 6-8 hours**

1. **Screen 1: Basics**
   - Location dropdown
   - Current rent input
   - Target home price
   - Annual income
   - Down payment
   - Validation and formatting
   - "Next" button

2. **Screen 2: Assumptions**
   - Years in home (slider, 1-20)
   - Mortgage rate (input with current rate default)
   - Home appreciation (slider with local average)
   - Investment return (slider, default 7%)
   - Property tax rate (auto-filled, show percentage)
   - "Calculate Results" button

3. **Navigation**
   - Simple back/next flow
   - Progress indicator (Step 1 of 3, etc.)

**Deliverable:** Working input flow

---

### Phase 5: Results Screen (Day 4)
**Time: 8-10 hours**

1. **Key Metrics Section**
   - Side-by-side cards: Rent vs. Buy
   - Monthly cost for each
   - Net worth after 10 years for each
   - Difference highlighted

2. **Interactive Chart** ⭐ (The delightful feature)
   - Line chart with Recharts
   - Two lines: Rent net worth vs. Buy net worth
   - X-axis: Years (1-20)
   - Y-axis: Net worth
   - Animated entrance
   - Break-even point marked

3. **Interactive Controls**
   - Timeline slider (scrub through years)
   - "What-if" sliders:
     - Home appreciation rate
     - Years you'll stay
     - Investment return
   - Real-time chart updates
   - Smooth animations with Framer Motion
   - Confetti effect when buy overtakes rent (or vice versa)

4. **Break-Even Callout**
   - Clear indication: "Break-even at X years"
   - Visual marker on chart
   - Explanation tooltip

**Deliverable:** Interactive results visualization

---

### Phase 6: Recommendation (Day 4)
**Time: 3-4 hours**

1. **Recommendation Logic**
   - Determine winner based on net worth at expected timeline
   - Calculate confidence (% difference)
   - Generate top 3 reasons
   - Identify critical assumption

2. **Recommendation Display**
   - Clear verdict with confidence badge
   - "After [Y] years, [OPTION] comes out ahead by $X"
   - Top 3 bullet points explaining why
   - Break-even timeline
   - One "However..." caveat
   - "Start Over" button

**Deliverable:** Clear recommendation screen

---

### Phase 7: Polish & Testing (Day 5)
**Time: 6-8 hours**

1. **Visual Polish**
   - Consistent spacing and typography
   - Color refinement
   - Loading states
   - Error states
   - Responsive design (basic)

2. **Animations**
   - Page transitions
   - Chart entrance
   - Number counting
   - Slider feedback

3. **Testing**
   - Calculation accuracy verification
   - Cross-browser testing
   - Mobile responsiveness check
   - Edge case handling
   - User flow testing

4. **Copy & Content**
   - Write clear, friendly copy
   - Add tooltips for key terms
   - Error messages
   - Help text

**Deliverable:** Polished, working MVP

---

### Phase 8: Deploy (Day 5)
**Time: 1-2 hours**

1. Deploy to Vercel/Netlify
2. Basic README
3. Smoke test in production

**Deliverable:** Live MVP

---

## Total Timeline: **5 days** (40-50 hours)

---

## MVP File Structure (Simplified)

```
rent-vs-buy/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── MetricCard.tsx
│   │   │   └── Slider.tsx
│   │   ├── InputScreen1.tsx
│   │   ├── InputScreen2.tsx
│   │   ├── ResultsScreen.tsx
│   │   ├── NetWorthChart.tsx
│   │   ├── WhatIfSliders.tsx
│   │   └── Recommendation.tsx
│   ├── utils/
│   │   ├── calculations.ts
│   │   └── formatting.ts
│   ├── data/
│   │   └── metroAreas.ts
│   ├── types/
│   │   └── index.ts
│   ├── hooks/
│   │   └── useRentVsBuyCalculation.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles/
│       └── globals.css
├── tests/
│   └── calculations.test.ts
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

---

## The Delightful Feature in Detail

### Interactive Net Worth Chart with Live What-If Analysis

**Why this specific feature?**
1. **Visual learning** - Users instantly grasp the comparison
2. **Engagement** - Interactive elements keep users exploring
3. **Shareability** - "Check this out!" moments
4. **Educational** - Shows sensitivity without overwhelming
5. **Technically impressive but achievable** - Recharts + Framer Motion

**User Experience:**
```
User lands on results screen
  ↓
Chart animates in, showing rent vs. buy lines
  ↓
User notices three sliders: "Home appreciation", "Years staying", "Investment return"
  ↓
User drags "Years staying" slider from 7 to 15 years
  ↓
Chart smoothly animates, lines extend
  ↓
Buy line crosses rent line at year 8
  ↓
🎉 Confetti burst! "Buying breaks even at 8 years"
  ↓
User plays with appreciation rate slider
  ↓
Real-time updates, chart responds instantly
  ↓
User has "aha!" moment about sensitivity
  ↓
Takes screenshot to share with partner
```

**Technical Implementation:**
- Recharts for the base chart
- Framer Motion for smooth line animations
- Canvas Confetti for celebration
- Debounced slider updates (100ms)
- Memoized calculations
- Smooth 60fps animations

---

## MVP Success Criteria

### Must Have
✅ Calculations accurate within 1% of NYT calculator
✅ Works on desktop Chrome, Safari, Firefox
✅ Interactive chart is smooth (60fps)
✅ Complete flow takes 5-10 minutes
✅ Clear recommendation at the end
✅ Basic mobile responsiveness

### Nice to Have (but not required for MVP)
- Perfect mobile experience
- All browsers including old Edge
- Extensive tooltips
- Advanced error handling
- Analytics

---

## What Makes This MVP Special

Even though it's stripped down, it still delivers:

1. **Accurate analysis** - All the core math is right
2. **Speed** - 5 minutes vs. 30 minutes for full version
3. **One "wow" moment** - The interactive chart
4. **Actionable** - Clear recommendation
5. **Better than existing calculators** - More interactive, more visual

---

## Post-MVP Roadmap (V2 Features)

Once MVP is validated:

### Iteration 1: Education & Depth
- Add progressive disclosure ("learn more" sections)
- Detailed cost breakdowns
- More assumptions (HOA, PMI, etc.)
- Educational tooltips

### Iteration 2: Time Investment
- Time calculator (the unique differentiator)
- Monetize time value
- Add to recommendation logic

### Iteration 3: Personalization
- Lifestyle factors questionnaire
- Save/load analyses
- Email summary
- Multiple scenario comparison

### Iteration 4: Polish
- Mobile-specific optimizations
- Advanced animations
- Dark mode
- Accessibility improvements

---

## MVP Development Principles

1. **Start with calculations** - Get the math right first
2. **One screen at a time** - Don't build everything in parallel
3. **Test as you go** - Verify calculations continuously
4. **Good enough design** - Clean and functional beats perfect
5. **Ship early** - Get feedback from real users
6. **Measure what matters** - Do users complete the flow?

---

## Risk Mitigation for MVP

### Risk: Calculation errors
**Mitigation:** Test against NYT calculator, document formulas, unit tests

### Risk: Chart performance
**Mitigation:** Memoize calculations, debounce updates, test on slower devices

### Risk: Too complex still
**Mitigation:** User test after Day 4, simplify if confused

### Risk: Not delightful enough
**Mitigation:** Focus on chart interactions, smooth animations, one great feature beats many mediocre ones

---

## MVP Launch Checklist

- [ ] Calculations verified against reference calculator
- [ ] Tested on Chrome, Safari, Firefox
- [ ] Basic mobile responsiveness works
- [ ] Interactive chart performs well
- [ ] All input validation works
- [ ] Clear recommendation logic
- [ ] No console errors
- [ ] README with screenshot
- [ ] Deployed to production URL
- [ ] Smoke test in production

---

## Estimated Effort Breakdown

| Phase | Hours | Percentage |
|-------|-------|------------|
| Setup & Foundation | 4-6 | 10-12% |
| Calculation Engine | 6-8 | 15-18% |
| Basic UI Components | 4-5 | 10% |
| Input Screens | 6-8 | 15-18% |
| Results Screen | 8-10 | 20-22% |
| Recommendation | 3-4 | 7-8% |
| Polish & Testing | 6-8 | 15-18% |
| Deploy | 1-2 | 2-4% |
| **TOTAL** | **40-50** | **100%** |

---

## Key Decisions for MVP

### What We're NOT Compromising On:
- ✅ Calculation accuracy
- ✅ One delightful interactive feature
- ✅ Clear, actionable recommendation
- ✅ Clean, modern design

### What We're Simplifying:
- ⚡ Fewer input fields (10 vs. 25)
- ⚡ Less educational content (tooltips vs. full explanations)
- ⚡ Simpler flow (3 screens vs. 6 stages)
- ⚡ Core features only (no time calculator yet)
- ⚡ Good-enough mobile (not perfect)

---

## Next Steps

1. ✅ Review and approve MVP plan
2. Initialize project (Phase 1)
3. Build calculation engine (Phase 2)
4. Create basic UI (Phase 3)
5. Build input flow (Phase 4)
6. Create interactive results (Phase 5)
7. Add recommendation (Phase 6)
8. Polish and test (Phase 7)
9. Deploy (Phase 8)
10. Get user feedback
11. Plan V2 based on learnings

---

## Success Definition

**MVP is successful if:**
- 5 users can complete the flow without help
- They trust the recommendation
- They say "that chart is cool!" or similar
- Calculations match reference tools
- They would share it with a friend

**Then we know we have product-market fit and can build V2.**

---

**Let's build the MVP! 🚀**

Focus on doing ONE thing exceptionally well: accurate rent vs. buy comparison with a delightful interactive visualization. Everything else can wait.
