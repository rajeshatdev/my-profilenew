# Rajesh S. — AI/ML Engineer & Software Developer Portfolio

Personal portfolio website built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Manual Assets & Configuration

1. **Profile Photograph**: Stored at `public/images/rajesh-s-profile.jpg` (already added and cropped).
2. **Resume PDF**: Place your actual resume PDF at `public/resume.pdf`.
3. **Production Domain**: After deploying to Vercel, update `SITE_URL` in `src/data/portfolio.js`, `public/sitemap.xml`, `public/robots.txt`, and `index.html` (`Person` JSON-LD `url` and `image`) with your actual production domain.
4. **Contact Form**: Set `VITE_CONTACT_ENDPOINT` in your `.env` (or Vercel Environment Variables) to a Formspree/Web3Forms endpoint to enable live form submissions.

## Vercel Deployment

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**: `VITE_CONTACT_ENDPOINT` (optional, for contact form)

## Google Search Console & Validation

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Add your production domain as a property and verify ownership (DNS TXT record recommended).
3. Submit `https://YOUR_DOMAIN/sitemap.xml`.
4. Use **URL Inspection** on:
   - `/` (Homepage)
   - `/about-rajesh-s` (Dedicated Profile Page)
   - All `/projects/*` pages
   and click **Test Live URL** → **Request Indexing**.
5. Validate structured data & performance:
   - [Google Rich Results Test](https://search.google.com/test/rich-results)
   - [Schema Markup Validator](https://validator.schema.org/)
   - [Google PageSpeed Insights](https://pagespeed.web.dev/)

## GitHub Profile README Template (`rajeshs-dev/rajeshs-dev`)

```markdown
# Hi, I'm Rajesh S 👋

**AI/ML Engineer | AI-Powered Software Developer**

Building Intelligent Solutions with AI and Modern Web Technologies.

- 🎓 B.E. Electronics and Communication Engineering — **IFET College of Engineering** (Expected 2029)
- 💼 AI/ML Intern — **Airkrit India**
- 🌐 Portfolio: [YOUR_PRODUCTION_DOMAIN](https://YOUR_PRODUCTION_DOMAIN)
- 💼 LinkedIn: [linkedin.com/in/rajeshatdev](https://www.linkedin.com/in/rajeshatdev/)

### Featured Projects
- **IFET Indent Management System** — Full-stack indent, inventory, and resource allocation system
- **TalentIQ AI** — AI-powered career matching platform
- **AI-Powered Browser Automation** — Python + Playwright + Gemini API automation
- **Jello AI Tools** — AI tools discovery platform
- **IFET Maintenance Management Portal** — Maintenance request & technician assignment portal
- **Machine Learning & Data Analysis Projects** — Python, NumPy, Pandas, Matplotlib, Scikit-learn
```

## LinkedIn Profile Consistency Checklist

- **Headline**: `AI/ML Engineer | AI-Powered Software Developer | B.E. ECE @ IFET`
- **Website / Contact Info**: Add your production portfolio URL.
- **About**: Match your biography, Airkrit India internship, and IFET College of Engineering education.
- **Featured**: Link your portfolio and key projects.
