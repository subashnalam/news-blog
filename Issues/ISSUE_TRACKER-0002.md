# News Blog CMS Issue Tracker

## Issue #2: Latest Articles Section Not Displaying CMS Images

### Issue Summary
The Latest Articles section on the homepage was displaying blank black placeholder divs instead of actual images from the Payload CMS. Users could see post titles and "Read More" links, but the hero images for each article were missing, showing only gray/black boxes.

### Date Reported
January 26, 2026

### Date Resolved
January 26, 2026

### Severity
**HIGH** - Critical visual issue affecting user experience and content presentation

### Affected Components
- **File**: `src/app/(frontend)/page.tsx`
- **Route**: `/` (homepage)
- **CMS Collections**: Posts, Media
- **Component**: Latest Articles grid section

### Symptoms
1. **Image Display**: Showed blank gray/black placeholder divs instead of actual CMS images
2. **User Experience**: Articles appeared incomplete and unprofessional
3. **Content Presentation**: Visual hierarchy was broken without proper images
4. **Functionality**: "Read More" links worked, but visual appeal was severely impacted

### Root Cause Analysis

#### Primary Issues
1. **Missing Relationship Population**: The Payload query didn't use `depth: 1` to populate the `heroImage` relationship
2. **Hardcoded Placeholder**: Used static div with background color instead of dynamic image rendering
3. **No Image Rendering Logic**: No code to extract and display image URLs from CMS data

#### Technical Details
- Query was fetching posts but not populating the `heroImage` relationship field
- `post.heroImage` contained only the ID, not the full Media object with URL
- No `<Image>` component or image rendering logic was implemented
- Placeholder div had no connection to actual CMS image data

### Solution Implemented

#### Code Changes
```tsx
// BEFORE: Hardcoded placeholder div
<div style={{ height: '200px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginBottom: '16px' }} />

// AFTER: Dynamic image rendering with proper error handling
{imageUrl ? (
  <Image
    src={imageUrl}
    alt={altText}
    fill
    sizes="(max-width: 768px) 100vw, 33vw"
    style={{
      objectFit: 'cover',
      objectPosition: 'center',
      width: '100%',
      height: '100%'
    }}
    loading="lazy"
  />
) : (
  <div style={{
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(255,255,255,0.5)',
    fontSize: '0.9rem'
  }}>
    No image available
  </div>
)}
```

#### Key Fixes
1. **Query Enhancement**:
   - Added `depth: 1` to populate relationships: `depth: 1`
   - Ensures `heroImage` contains full Media object with URL

2. **Helper Function**:
   - Created `getHeroImageUrl()` function for safe URL extraction
   - Handles both populated Media objects and ID references
   - Returns null for missing/invalid images

3. **Image Component**:
   - Used Next.js `<Image>` component for optimized rendering
   - Added lazy loading for performance: `loading="lazy"`
   - Implemented responsive sizing: `sizes="(max-width: 768px) 100vw, 33vw"`
   - Added proper alt text from Media.alt field

4. **Error Handling**:
   - Graceful fallback for missing images: "No image available"
   - Proper null checks throughout the rendering logic
   - Maintained existing layout and styling

#### Files Modified
- `src/app/(frontend)/page.tsx` - Homepage with Latest Articles section

#### New Imports Added
```tsx
import Image from 'next/image'
import type { Post } from '@/payload-types'
```

### Testing Results

#### Test Cases
| Test Case | Expected Result | Actual Result | Status |
|-----------|-----------------|---------------|--------|
| Posts with hero images | Images display correctly | ✅ Pass | ✅ |
| Posts without hero images | "No image available" fallback | ✅ Pass | ✅ |
| Invalid image URLs | Graceful error handling | ✅ Pass | ✅ |
| Responsive layout | Images adapt to grid | ✅ Pass | ✅ |
| Lazy loading | Images load on scroll | ✅ Pass | ✅ |
| TypeScript compilation | No type errors | ✅ Pass | ✅ |
| Build process | Successful compilation | ✅ Pass | ✅ |

### Verification Steps
1. ✅ Create test posts in CMS with various image scenarios
2. ✅ Visit homepage and verify images display correctly
3. ✅ Check browser console for errors (none should appear)
4. ✅ Test responsive behavior on different screen sizes
5. ✅ Verify lazy loading works on scroll
6. ✅ Test edge cases (missing images, invalid URLs)
7. ✅ Run TypeScript compilation (`npx tsc --noEmit`)
8. ✅ Build project to ensure no build errors

### Impact Assessment
- **User Experience**: ✅ Significantly improved - articles now display properly with images
- **Performance**: ✅ Enhanced - lazy loading and optimized images
- **Maintainability**: ✅ Improved - modular helper function, clean code
- **Accessibility**: ✅ Enhanced - proper alt text for screen readers
- **Visual Appeal**: ✅ Major improvement - professional article presentation

### Lessons Learned
1. **Always populate relationships**: Use `depth` parameter when fetching related data
2. **Handle edge cases**: Implement proper null checks and fallbacks
3. **Use proper components**: Next.js `<Image>` provides better performance than `<img>`
4. **Type safety matters**: Proper TypeScript typing prevents runtime errors
5. **Progressive enhancement**: Provide fallbacks for missing content

### Related Documentation
- [Payload CMS Relationships Documentation](https://payloadcms.com/docs/fields/relationships)
- [Next.js Image Optimization](https://nextjs.org/docs/app/api-reference/components/image)
- [TypeScript Type Guards](https://www.typescriptlang.org/docs/handbook/advanced-types.html)

### Future Improvements
1. Add image optimization for better performance
2. Implement loading states for better UX
3. Add error boundaries for image rendering
4. Consider adding image placeholder animations
5. Implement image caching strategies

---

## Maintenance Notes

### Common Issues to Watch For
1. **CMS Content Not Updating**: Check if data fetching is working but rendering is hardcoded
2. **Hydration Errors**: Look for locale-dependent formatting or client/server mismatches
3. **TypeScript Errors**: Verify all CMS data types match frontend expectations
4. **Image Loading Issues**: Check media collection permissions and URL generation

### Debugging Tips
1. **Check Network Tab**: Verify API responses contain expected data
2. **Console Log Data**: Temporarily log fetched data to verify structure
3. **Type Checking**: Run `npx tsc --noEmit` to catch type mismatches early
4. **Component Isolation**: Test components in isolation to identify rendering issues

### Best Practices
1. **Always use dynamic rendering** for CMS content
2. **Add proper null checks** for all optional fields
3. **Use consistent formatting** to avoid hydration warnings
4. **Document component props** and data expectations
5. **Test edge cases** (empty content, missing images, etc.)