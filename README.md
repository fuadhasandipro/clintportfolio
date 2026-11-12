# Clint Portfolio — Official Landing Page & Digital Business Card

> **"One Treatment + Black Women's Hair Will Never Be The Same Again"**  
> Master Healthy Hair Care by Clint McPherson • Washington, DC / DMV Area

---

## 🌟 Overview & Client Requirements Addressed

1. **Headline: "Kids and Wash-n-Go"**
   - Featured in its own dedicated section (`src/components/KidsWashGo.jsx`) with photos (`Kids and Wash-n-Go section-1.jpeg` & `2.jpeg`).
   - Highlights tear-free detangling for young girls and daughters (featuring Madison's testimonial) and fast 30-minute wash-n-go styling.

2. **Transferred Tagline & Brand Banner Image**
   - The brand image (`business name and then there's a symbol.jpeg`) and handwritten notebook note (`tagline.jpeg`) are directly integrated into the Hero and Story sections.
   - Tagline prominently rendered in brand colors (Champagne Gold `#e5c07b` & Rose Pink `#f26895` on Obsidian Black `#0c090b`).

3. **Logo System (Symbol Mark vs Wordmark)**
   - **Symbol:** Illustrated Black woman with flowing pink/gold coils reading her book/portfolio.
   - **Wordmark:** "Clint Portfolio" set in elegant serif typography.
   - Provided as individual assets (`brand-symbol.png`, `brand-header.png`, `logo-banner.jpeg`) and styled cleanly across the header, digital card, and footer.

4. **Digital Business Card for Text / SMS Responses**
   - Accessible anywhere via the **Digital Card** button or directly by visiting `https://yoursite.com/#card`.
   - **1-Tap Save Contact (.vcf):** Generates and downloads a vCard file that automatically saves Clint McPherson to iPhone & Android phone contacts.
   - **Direct WhatsApp Chat & Direct Phone Dialing.**
   - **Scannable QR Code:** For in-salon scanning straight from Clint's phone.
   - **SMS / Share Card Link:** Pre-filled text message to quickly share with clients.

5. **CTA Form vs. WhatsApp Contact (Both Integrated!)**
   - Floating Quick-Action Bar with 1-tap WhatsApp and Phone Call buttons.
   - 60-Second Consultation Request Form with celebratory confetti.
   - Instant **"Send My Answers to Clint on WhatsApp"** button so clients can forward their details with one click.

6. **Interactive "Split in Half" Transformations**
   - The 4 side-by-side comparison photos (`portfolio-split this in half-1.jpeg` through `4.jpeg`) have been sliced into high-resolution Before & After images (`split-1-before.jpg`, `split-1-after.jpg`, etc.).
   - Includes an **Interactive Draggable Before/After Slider** and a **Side-by-Side Comparison** mode.

7. **Video Testimonial & Salon Process**
   - Full HTML5 player for **Adia's Video Review** (`adia-testimonial.mp4`) with quotes and transcript highlights.
   - Full HTML5 player for **Salon Blowout Artistry** (`portfolio-video.mp4`).

8. **Authentic Testimonials Wall**
   - Stories from track athletes, busy mothers, daughters, NYC travelers, and 15+ year loyal clients.
   - Gallery of real WhatsApp chat receipts (`mor-testies.jpeg`, `other-testies.jpeg`, `testi-1.jpeg`, `testi-2.jpeg`, `testi-3.jpeg`).

---

## 📁 Project Structure

```
newversiohere/
├── dist/                          # Production-ready static build (ready to deploy)
│   ├── index.html
│   ├── assets/                    # Compiled CSS and JS
│   └── media/                     # Images, split transformations, videos
├── public/
│   └── media/                     # Raw & processed images, videos, audio
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # Fixed header with brand symbol, quick call, WhatsApp
│   │   ├── Hero.jsx               # Hero with official banner, bold tagline & CTAs
│   │   ├── PainPoints.jsx         # "The Shrinkage is Real... But Not Anymore"
│   │   ├── ScienceProcess.jsx     # Glyoxylic Carbocysteine & pure keratin explanation
│   │   ├── BeforeAfterSlider.jsx  # Interactive Before/After slider & split comparisons
│   │   ├── KidsWashGo.jsx         # "Kids and Wash-n-Go" headline section
│   │   ├── VideoShowcase.jsx      # Adia's Video Review + Salon process video
│   │   ├── PortfolioGallery.jsx   # 10-item filterable portfolio with lightbox
│   │   ├── TestimonialsWall.jsx   # Client stories + WhatsApp screenshot receipts
│   │   ├── NotebookStory.jsx      # Original handwritten notebook & logo breakdown
│   │   ├── BookingCTA.jsx         # Dual CTA (Form + WhatsApp + Direct Call)
│   │   ├── FAQ.jsx                # Frequently asked questions
│   │   ├── Footer.jsx             # Footer with contact, location, copyright
│   │   ├── FloatingBar.jsx        # Persistent mobile bottom action bar
│   │   ├── DigitalBusinessCardModal.jsx # Digital business card popup & #card route
│   │   ├── ImageModal.jsx         # Full-resolution lightbox preview
│   │   └── Icons.jsx              # Custom SVG icons (Instagram, TikTok)
│   ├── data/
│   │   └── content.js             # Centralized texts, phone, email, reviews, and FAQs
│   ├── utils/
│   │   └── vcard.js               # .vcf contact generator & native share utility
│   ├── App.jsx                    # Root application component
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Tailwind CSS & custom luxury styling
├── index.html                     # HTML shell with Google Fonts & Open Graph tags
├── package.json                   # Dependencies: React 19, Tailwind CSS v4, Lucide
└── vite.config.js                 # Vite bundler configuration
```

---

## 🚀 How to Run Locally

1. Open PowerShell in `c:\Users\Dipro\Desktop\ctosy\newversiohere`:
   ```powershell
   cd c:\Users\Dipro\Desktop\ctosy\newversiohere
   ```
2. Start the development server:
   ```powershell
   npm run dev
   ```
   Or preview the production build:
   ```powershell
   npm run preview
   ```
3. Open `http://localhost:5173/` in your browser.

---

## 📱 How to Use the Digital Business Card in Text Responses

Whenever Clint is texting with a prospective or existing client, he can send:
```text
Hi! Here is my digital card and portfolio: https://yourdomain.com/#card
Save my contact directly to your phone or check out my before & afters!
```
When the client taps that link:
1. The site loads and **automatically pops up the Digital Business Card**.
2. The client can tap **"Save Contact To Phone (.vcf)"** to save Clint's number `(202) 567-1190` directly into their phonebook.
3. They can tap **"WhatsApp Chat"** or **"Call"** with a single touch.
