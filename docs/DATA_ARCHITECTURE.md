# Data Architecture - Future-Proof Design

## Overview

The data layer is designed to start simple (static data) but easily evolve to API-based data without changing application code.

## Architecture Pattern: Repository Pattern

```
Application Code
      ↓
 dataService (abstraction layer)
      ↓
   ┌──────┴──────┐
   ↓             ↓
Static Data    API Data
(MVP)          (Future)
```

## Current Implementation (MVP)

### File Structure

```
src/
├── types/
│   └── location.ts          # Type definitions (future-proof)
├── data/
│   ├── metroAreas.ts        # Static metro data
│   └── defaultAssumptions.ts # Static market assumptions
└── services/
    └── dataService.ts       # Abstraction layer (ready for APIs)
```

### How It Works (MVP)

```typescript
// Component code - same whether data is static or from API
import { dataService } from '../services/dataService';

// Get metro data
const metros = await dataService.getAllMetros();
const sfData = await dataService.getMetro('sf-bay-area');

// Get market assumptions
const assumptions = await dataService.getMarketAssumptions();
```

**Behind the scenes (MVP):** Returns static data from JSON files.

## Future Evolution

### Phase 2: Hybrid (API with Static Fallback)

Enable API usage with a config change:

```typescript
// In your app initialization
dataService.updateConfig({
  useMetroAPI: true,
  useMarketDataAPI: true,
  metroAPIEndpoint: 'https://api.zillow.com/v1',
  marketDataAPIEndpoint: 'https://api.freddiemac.com/v1'
});
```

**Benefits:**
- No application code changes needed
- Automatic fallback if API fails
- Gradual migration (enable one API at a time)

### Phase 3: Full API Integration

```typescript
// dataService.ts (future implementation)
async getMetro(id: string): Promise<MetroDataResponse> {
  try {
    // Try API first
    const response = await fetch(`${this.config.metroAPIEndpoint}/${id}`);
    const apiData = await response.json();

    return {
      success: true,
      data: apiData,
      source: { provider: 'zillow', timestamp: new Date() }
    };
  } catch (error) {
    // Fallback to static data
    const staticData = getStaticMetroById(id);

    return {
      success: true,
      data: staticData,
      source: { provider: 'static', timestamp: new Date() },
      error: 'API unavailable, using cached data'
    };
  }
}
```

## Caching Strategy

### Current (MVP)
- In-memory cache with configurable TTL (default: 24 hours)
- Automatic cache invalidation
- Manual cache clearing available

### Future Options
1. **localStorage** - Persist across sessions
2. **IndexedDB** - Large data sets
3. **Service Worker** - Offline support
4. **Redis/CDN** - Server-side caching

## Data Sources & API Integration Plan

### Metro Area Data

| Data Point | MVP Source | Future API | Update Frequency |
|------------|-----------|------------|------------------|
| Home Prices | Static (Nov 2024) | Zillow ZHVI | Monthly |
| Rent Levels | Static | Zillow ZORI | Monthly |
| Property Tax | Static | Tax Foundation | Annually |
| Insurance Rates | Static | III.org | Annually |
| Appreciation | Static (10yr avg) | FHFA HPI | Quarterly |

### Market Data

| Data Point | MVP Source | Future API | Update Frequency |
|------------|-----------|------------|------------------|
| Mortgage Rates | Static (7.0%) | Freddie Mac PMMS | Weekly |
| Investment Returns | Static (7% historical) | Market indices | Daily |
| Inflation | Static (2.5%) | BLS/FRED | Monthly |

## API Integration Roadmap

### Immediate Next Steps (Post-MVP)
1. **Mortgage Rate API** - Easiest, highest impact
   - Freddie Mac has a public endpoint
   - Updates weekly
   - Simple integration

### Medium Term
2. **Home Price Data** - Moderate complexity
   - Zillow API (requires partnership) OR
   - Redfin public data OR
   - FHFA House Price Index API (public, free)

3. **Economic Indicators** - Low complexity
   - FRED API (Federal Reserve)
   - Free, well-documented
   - Inflation, interest rates, etc.

### Long Term
4. **Real-time Rent Data** - Higher complexity
   - Apartment List API OR
   - Rentometer API OR
   - Zillow rental data

## Example API Integrations

### Freddie Mac Mortgage Rates

```typescript
async function fetchCurrentMortgageRate(): Promise<number> {
  const response = await fetch('http://www.freddiemac.com/pmms/pmms30.xml');
  const xml = await response.text();
  // Parse XML and extract current rate
  const rate = parseXMLRate(xml);
  return rate / 100; // Convert to decimal
}
```

### FRED Economic Data

```typescript
async function fetchInflationRate(): Promise<number> {
  const apiKey = process.env.FRED_API_KEY;
  const response = await fetch(
    `https://api.stlouisfed.org/fred/series/observations?series_id=CPIAUCSL&api_key=${apiKey}`
  );
  const data = await response.json();
  return calculateYoYInflation(data.observations);
}
```

### FHFA House Price Index

```typescript
async function fetchMetroAppreciation(metroCode: string): Promise<number> {
  const response = await fetch(
    `https://www.fhfa.gov/HPI_master.csv`
  );
  const csv = await response.text();
  return parseMetroAppreciation(csv, metroCode);
}
```

## Type Safety

All data flows through strongly-typed interfaces:

```typescript
interface MetroArea {
  id: string;
  name: string;
  medianHomePrice: number;
  // ... more fields
  dataSource?: DataSource;  // Track where data came from
  lastUpdated?: Date;        // Track freshness
}

interface DataSource {
  provider: 'static' | 'zillow' | 'freddie-mac' | 'fred' | 'custom';
  timestamp: Date;
  version?: string;
}
```

This ensures:
- Type safety across static and API data
- Consistent error handling
- Source attribution
- Data freshness tracking

## Benefits of This Architecture

### For MVP
✅ Simple - just import static data
✅ Fast - no network requests
✅ Reliable - no API dependencies
✅ Free - no API costs

### For Future
✅ Easy migration - change config, not code
✅ Gradual rollout - enable APIs one at a time
✅ Fallback safety - always have static data
✅ Flexibility - swap APIs without refactoring

## Testing Strategy

### Unit Tests
```typescript
describe('dataService', () => {
  it('should return static data when API is disabled', async () => {
    const service = new DataService({ useMetroAPI: false });
    const result = await service.getMetro('sf-bay-area');
    expect(result.success).toBe(true);
    expect(result.source.provider).toBe('static');
  });

  it('should cache results', async () => {
    const service = new DataService({ enableCaching: true });
    await service.getMetro('sf-bay-area'); // First call
    const cached = await service.getMetro('sf-bay-area'); // Should be cached
    expect(cached.source.provider).toBe('static');
  });
});
```

### Integration Tests (Future)
```typescript
describe('API integration', () => {
  it('should fetch from Zillow API', async () => {
    const service = new DataService({
      useMetroAPI: true,
      metroAPIEndpoint: 'https://api.zillow.com/v1'
    });
    const result = await service.getMetro('sf-bay-area');
    expect(result.source.provider).toBe('zillow');
  });

  it('should fallback to static on API failure', async () => {
    // Mock API failure
    const result = await service.getMetro('sf-bay-area');
    expect(result.success).toBe(true);
    expect(result.source.provider).toBe('static');
  });
});
```

## Usage Examples

### Basic Usage (MVP)
```typescript
import { dataService } from './services/dataService';

// Get all metros for dropdown
const metros = await dataService.getAllMetros();

// Get specific metro data
const sf = await dataService.getMetro('sf-bay-area');
if (sf.success) {
  console.log(`SF median price: $${sf.data.medianHomePrice}`);
}

// Get market assumptions
const assumptions = await dataService.getMarketAssumptions();
console.log(`Current mortgage rate: ${assumptions.data.mortgageRate}%`);
```

### Advanced Usage (Future)
```typescript
// Enable real-time data
dataService.updateConfig({
  useMetroAPI: true,
  useMarketDataAPI: true
});

// Force refresh
dataService.clearCache();
const freshData = await dataService.getMetro('sf-bay-area');

console.log(`Data from: ${freshData.source.provider}`);
console.log(`Last updated: ${freshData.source.timestamp}`);
```

## Migration Path

### Step 1: MVP Launch (Static Data)
- Use static data files
- No API dependencies
- Fast, reliable, free

### Step 2: Add Mortgage Rate API
- Minimal code change
- High user value (always current rates)
- Test API integration patterns

### Step 3: Add Home Price API
- Quarterly/monthly updates
- More accurate regional data
- Validate caching strategy

### Step 4: Full API Integration
- All data sources live
- Static data as fallback only
- Production monitoring

## Monitoring & Observability (Future)

```typescript
// Track API health
dataService.on('api-error', (error) => {
  console.error('API Error:', error);
  analytics.track('data_api_failure', { provider: error.source });
});

// Track cache hits
dataService.on('cache-hit', (key) => {
  analytics.track('cache_hit', { key });
});

// Track data freshness
const { data, source } = await dataService.getMetro('sf-bay-area');
const ageInHours = (Date.now() - source.timestamp.getTime()) / (1000 * 60 * 60);

if (ageInHours > 24) {
  console.warn('Data is older than 24 hours');
}
```

## Summary

This architecture allows us to:

1. **Ship fast** with static data (MVP)
2. **Iterate confidently** with type safety
3. **Scale gradually** by enabling APIs one at a time
4. **Stay resilient** with automatic fallbacks
5. **Track quality** with source attribution

The application code never needs to know whether data comes from a JSON file or a live API - it just calls `dataService.getMetro()` and gets the data it needs.

**Bottom line:** Build for today, ready for tomorrow. 🚀
