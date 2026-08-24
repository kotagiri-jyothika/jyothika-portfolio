Jyothika's Portfolio Website
Professional portfolio showcasing cloud engineering, data engineering, and security expertise.

OVERVIEW
Built with clean, intentional design. No frameworks. No templates. Pure HTML5, CSS3, and vanilla JavaScript.

Stack:
- HTML5 (semantic structure)
- CSS3 (custom styling, animations, responsive design)
- JavaScript (scroll interactions, navigation, accessibility)

STRUCTURE
portfolio/
├── index.html (main page structure)
├── styles.css (all styling and animations)
├── script.js (interactions and scroll effects)


FEATURES

Navigation
- Fixed left sidebar (desktop) / responsive top bar (mobile)
- Smooth scroll navigation with active state highlighting
- Mobile-optimized layout

Projects
- 4 featured projects with detailed case studies
- Problem → Approach → Learning → Impact framework
- Asymmetrical layout that changes per project
- Subtle hover effects and visual accents

Design
- Dark mode by default (light mode auto-detected via prefers-color-scheme)
- Accessibility-first approach
- Respects prefers-reduced-motion setting
- WCAG AA contrast compliance
- Responsive from 320px to 4K

Animations
- Fade-in on scroll (no parallax, clean and professional)
- Subtle hover effects (2px lift, color transitions)
- Smooth transitions (0.3s - 0.6s)
- Performance-optimized (uses CSS transforms, not layout shifts)

CUSTOMIZATION

Content Updates
1. Open index.html
2. Update hero section text
3. Modify project details, case studies, skills
4. Update contact links (email, LinkedIn, GitHub)

Colors
Edit :root variables in styles.css:
--bg-primary: #0F1419
--accent-primary: #00D4FF
--text-primary: #E8EAED

(Keep the color palette consistent - don't add more than 3 accent colors)

Typography
All font sizes defined in styles.css:
h1: 56px
h2: 36px
h3: 28px
body: 16px

(System fonts used for fast loading: -apple-system, BlinkMacSystemFont, Segoe UI)

DEPLOYMENT TO NETLIFY

Option 1: Connect GitHub (Recommended)
1. Create a GitHub repository for your portfolio
2. Push all files (index.html, styles.css, script.js)
3. Go to netlify.com and sign up (free account)
4. Click "New site from Git"
5. Connect your GitHub account
6. Select your portfolio repository
7. Netlify auto-detects settings
8. Click "Deploy site"
9. Your site is live (auto-generated URL)

Option 2: Manual Drag & Drop
1. Create a folder with index.html, styles.css, script.js
2. Go to netlify.com
3. Drag & drop your folder onto the interface
4. Wait for deployment
5. Get a live URL instantly

Option 3: Netlify CLI (Advanced)
npm install -g netlify-cli
netlify login
netlify deploy --prod

CUSTOM DOMAIN
After deployment:
1. Go to Site Settings in Netlify
2. Click "Domain management"
3. Add your custom domain (e.g., jyothika.dev)
4. Follow DNS setup instructions from your domain registrar
5. Netlify provides free SSL certificate (automatic)

BUILD & OPTIMIZATION

No build step required. This is pure HTML/CSS/JS.

For production optimization:
1. Minify CSS: Use an online tool or build tool
2. Minify JS: Use an online tool or build tool
3. Optimize images: Use tools like TinyPNG or Squoosh
4. Use Netlify's built-in compression

PERFORMANCE
- Load time: <1s (optimized)
- Lighthouse score: 95+ (mobile and desktop)
- No external frameworks (fast)
- No render-blocking resources
- CSS and JS are small and inline-friendly

ACCESSIBILITY
- Semantic HTML (correct heading hierarchy)
- ARIA labels where needed
- Keyboard navigation (Tab through links)
- Skip to main content link
- Color contrast: WCAG AA compliant
- Respects prefers-reduced-motion
- Focus states visible on all interactive elements

BROWSER SUPPORT
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support
- IE11: Not supported (but that's fine - IE is deprecated)

SEO OPTIMIZATION
- Semantic HTML structure
- Meta descriptions
- Open Graph tags (optional)
- Structured data (optional)

To add: Update head section of index.html with:
<meta name="description" content="Your description">
<meta property="og:title" content="Jyothika - Cloud Engineer">
<meta property="og:description" content="Cloud engineer building secure systems...">

ANALYTICS (Optional)
Add Google Analytics to track visitors:
1. Create a Google Analytics account
2. Get your measurement ID
3. Add script to end of index.html:

<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>

CONTACT FORM (Optional Enhancement)
Currently links to mailto: - works but no backend.

To add a contact form with backend:
1. Use Netlify Forms (easiest)
2. Use Formspree (free tier available)
3. Use Getform (free tier)

For Netlify Forms:
<form name="contact" method="POST" data-netlify="true">
  <input type="email" name="email" required>
  <textarea name="message"></textarea>
  <button type="submit">Send</button>
</form>

MOBILE OPTIMIZATION
- Sidebar collapses to top bar on <768px
- Touch-friendly buttons (min 44x44px)
- Readable font sizes on mobile
- No horizontal scroll
- Proper viewport meta tag

TEST RESPONSIVELY
1. Open browser DevTools (F12)
2. Click device toggle
3. Test at: 320px, 480px, 768px, 1024px, 1440px
4. Check all sections on each breakpoint

FUTURE ENHANCEMENTS

Easy additions:
- Blog section (add blog.html)
- Resume download link
- GitHub embed (show repos)
- LinkedIn feed
- Medium articles
- Newsletter signup

More complex:
- CMS integration (for easier content updates)
- Dynamic project gallery
- Comment section (Disqus)
- Search functionality

GITHUB SETUP

1. Create public repo: your-username/portfolio
2. Add these files:
   - index.html
   - styles.css
   - script.js
   - README.md
   - netlify.toml (optional)

3. Use .gitignore:
   node_modules/
   .DS_Store
   *.log

4. Commit and push:
   git add .
   git commit -m "Initial portfolio"
   git push origin main

TROUBLESHOOTING

Site not loading?
- Check file names match exactly (case-sensitive)
- Verify HTML links to correct CSS/JS file paths
- Check browser console for errors (F12)

Styles not showing?
- Clear browser cache (Ctrl+Shift+Delete)
- Check styles.css is in same folder as index.html
- Verify <link> tag in HTML head

Navigation not working?
- Check section IDs match nav-link data-section attributes
- Test in browser console: document.querySelector('#about')
- Ensure JavaScript file is loaded (check F12 Network tab)

Responsive not working?
- Check viewport meta tag in HTML head
- Test in actual mobile device (not just DevTools)
- Clear browser cache

LICENSING
This portfolio is your own work. Feel free to modify, redesign, and republish as needed.

SUPPORT
Netlify documentation: docs.netlify.com
HTML/CSS/JS reference: mdn.org
Troubleshooting: Check browser console (F12) for error messages

LAST UPDATED
January 2026

For updates or custom modifications, contact your developer or refer to the source code comments.
