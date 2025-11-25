# Testing Guide - For Non-Engineers 👋

## Quick Start

### Is the app running?
1. Look for this message in your terminal:
   ```
   ➜  Local:   http://localhost:3000/
   ```
2. Open your browser and go to: **http://localhost:3000**
3. You should see the app!

### How to stop the app
- In your terminal, press: `Ctrl + C`

### How to start the app again
```bash
npm run dev
```

---

## What We've Built So Far ✅

### Phase 1: Foundation (DONE!)
- ✅ Project initialized with React + TypeScript
- ✅ Tailwind CSS for styling
- ✅ Dependencies installed (charts, animations, etc.)
- ✅ Development server running
- ✅ Type definitions created

### What You Can See Now:
- Open http://localhost:3000
- You'll see a basic page that says "Rent or Buy?"
- This is just the shell - we're about to build the actual calculator!

---

## Current File Structure

```
rent-vs-buy/
├── src/
│   ├── data/
│   │   ├── metroAreas.ts          ✅ 20 metro areas with real data
│   │   └── defaultAssumptions.ts  ✅ Market assumptions & tax data
│   ├── services/
│   │   └── dataService.ts         ✅ Future-proof data access layer
│   ├── types/
│   │   ├── location.ts            ✅ Metro & market data types
│   │   ├── inputs.ts              ✅ User input types
│   │   ├── results.ts             ✅ Calculation result types
│   │   └── index.ts               ✅ Central type exports
│   ├── App.tsx                    ✅ Main app (basic shell for now)
│   ├── main.tsx                   ✅ App entry point
│   └── styles/
│       └── globals.css            ✅ Global styles
├── package.json                   ✅ Dependencies
├── README.md                      ✅ Setup guide
└── index.html                     ✅ HTML template
```

---

## Next Steps (What We're Building Next)

### Phase 2: Calculation Engine (NEXT!)
This is the brain of the app - all the financial math.

**What it will do:**
- Calculate mortgage payments
- Project home equity over time
- Calculate investment growth if renting
- Compare net worth in both scenarios
- Find the break-even point

**You won't see anything yet** - this is backend logic.
We'll test it with simple scripts before hooking it up to the UI.

### Phase 3: UI Components
Create the building blocks:
- Buttons
- Input fields
- Cards
- Sliders

**You'll start seeing visual progress here!**

### Phase 4: Input Screens
Build the forms where users enter:
- Their location
- Current rent & income
- Down payment saved
- Home price target

**You'll be able to interact with the app!**

### Phase 5: Results Screen
The **delightful interactive chart**:
- Beautiful line chart showing rent vs. buy over time
- Live sliders to adjust assumptions
- Real-time updates
- Confetti when lines cross! 🎉

**This is where it gets FUN!**

### Phase 6: Recommendation
Final screen that says:
- "Buying is better for you because..."
- OR "Renting is better for you because..."
- Clear reasons
- Action steps

---

## How to Test As We Build

### After Each Phase, I'll Tell You:

1. **What to look for** in the browser
2. **How to interact** with new features
3. **What should happen** when you click/type
4. **What to try** to test edge cases

### Example Testing Session (Future):

```
ME: "I just added the location selector. Refresh your browser."

YOU:
1. Refresh http://localhost:3000
2. Click the dropdown
3. Type "San Francisco"
4. Select "San Francisco Bay Area"
5. You should see: "Median home price: $1.2M"

ME: "Perfect! Now let's build the next piece..."
```

---

## Common Issues & How to Fix Them

### 1. Browser shows error screen
**What to do:**
1. Check your terminal - look for error messages in red
2. Tell me what the error says
3. I'll fix it!

### 2. Changes not showing up
**Try:**
1. Hard refresh: `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows)
2. Clear browser cache
3. Restart dev server: `Ctrl + C` then `npm run dev`

### 3. Terminal shows errors
**What to do:**
1. Copy the error message
2. Share it with me
3. Don't panic - errors are normal during development!

### 4. Port already in use
**Fix:**
```bash
lsof -ti:3000 | xargs kill -9
npm run dev
```

### 5. Module not found
**Fix:**
```bash
npm install
```

---

## Understanding What You See

### In the Browser:

**Right now:** Just a title and placeholder text
**Soon:**
- Input forms
- Interactive charts
- Real-time calculations
- Beautiful animations

### In the Terminal:

**Good signs (green/white text):**
```
✓ Built in 123ms
```

**Warnings (yellow):** Usually okay, ignore unless I say otherwise

**Errors (red):** Tell me about these!

---

## Browser Developer Tools (Your Friend!)

### How to Open:
- **Mac:** `Cmd + Option + I`
- **Windows:** `F12`
- **Or:** Right-click → "Inspect"

### Tabs You'll Use:

**Console:**
- See error messages
- See logs from the app
- Useful for debugging

**Elements:**
- See HTML structure
- See what CSS is applied
- Useful for understanding layout

**Network:**
- See data loading
- Not super important for MVP

---

## Testing Checklist (For Later)

When the app is built, we'll test:

### Different Metro Areas:
- [ ] San Francisco (expensive, low property tax)
- [ ] Austin (hot market, high property tax)
- [ ] Chicago (affordable, very high property tax)

### Different Timelines:
- [ ] 2 years (should favor renting)
- [ ] 7 years (could go either way)
- [ ] 15 years (often favors buying)

### Edge Cases:
- [ ] $0 down payment
- [ ] 50% down payment
- [ ] Very high income ($500K+)
- [ ] Modest income ($50K)
- [ ] Negative home appreciation
- [ ] Very high home appreciation (10%+)

---

## What Success Looks Like

### For Each Feature:
1. ✅ No errors in console
2. ✅ Looks good visually
3. ✅ Works when you interact with it
4. ✅ Shows correct data
5. ✅ Responds quickly (< 1 second)

### For the Full App:
1. ✅ You can complete the full flow
2. ✅ Results make sense
3. ✅ Charts are smooth and interactive
4. ✅ Recommendation is clear
5. ✅ You'd actually use it to make a decision!

---

## Questions to Ask Yourself While Testing

1. **Is it clear what I should do next?**
2. **Do I understand what each input means?**
3. **Are the results surprising or confusing?**
4. **Would my non-technical friend understand this?**
5. **Is anything broken or janky?**
6. **Does it feel good to use?**

---

## My Role in Testing

As we build, I'll:

1. ✅ Write the code
2. ✅ Test basic functionality
3. ✅ Tell you what to look for
4. ✅ Guide you through testing
5. ✅ Fix bugs you find
6. ✅ Explain how things work

Your role:

1. ✅ Open the browser and look at it
2. ✅ Click around and try things
3. ✅ Tell me if something seems off
4. ✅ Ask questions when confused
5. ✅ Give feedback on UX ("This is confusing" or "This is cool!")

---

## Current Status Summary

✅ **What's working:**
- Development server running at http://localhost:3000
- Basic app shell rendering
- Tailwind CSS styling loaded
- All dependencies installed
- Type system in place

🚧 **What's next:**
- Build calculation engine (the math)
- Create UI components (buttons, inputs, cards)
- Build input screens (forms)
- Create results visualization (charts!)
- Add final recommendation

⏱️ **Estimated time to working MVP:**
- Calculation engine: 4-6 hours
- UI components: 4-6 hours
- Input flow: 6-8 hours
- Results screen: 8-10 hours
- Recommendation: 3-4 hours
- Polish: 6-8 hours

**Total: ~35-45 hours** (about 1 week of focused work)

---

## Pro Tips

1. **Keep the terminal visible** while using the browser - you'll see live updates

2. **Use two monitors** if possible:
   - Browser on one
   - Code/terminal on the other

3. **Don't be afraid to break things** - that's what development is for!

4. **Take screenshots** of bugs/issues to share with me

5. **Trust the process** - it will look rough at first, then suddenly come together!

---

**Ready to build the calculation engine? Let me know when you want to continue!** 🚀
