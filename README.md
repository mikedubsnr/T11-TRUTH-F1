# T11 TRUTH - F1 Fan Base & Premium Apparel

A premium, lead-generation focused website for T11 TRUTH F1 Fan Base featuring:
- Premium F1-themed animations and UI
- Product showcase (3 hoodies: Cream, Black, Grey)
- YouTube Video Aggregator for official F1 content
- News section referencing Formula1.com
- Lead capture forms (newsletter, waitlist, hero)
- UK-based with international shipping

## 🚀 Deploy to GitHub Pages

### Step 1: Create Repository
1. Go to [GitHub](https://github.com) and create a new repository named `t11-truth-f1`
2. Make it public

### Step 2: Upload Files
Upload all files from this folder to your repository:
```
t11-truth-f1/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   └── images/
│       ├── Logo.png
│       └── hoodies.jpg
└── README.md
```

### Step 3: Enable GitHub Pages
1. Go to repository **Settings**
2. Navigate to **Pages** section
3. Under "Source", select **Deploy from a branch**
4. Select **main** branch and **/(root)** folder
5. Click **Save**
6. Your site will be live at `https://yourusername.github.io/t11-truth-f1/`

## 🔑 YouTube API Setup (Optional but Recommended)

The video aggregator uses the YouTube Data API v3 to search official Formula 1 content.

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the **YouTube Data API v3**
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. (Recommended) Restrict the key to YouTube Data API and your GitHub Pages URL
6. Copy the key and paste it in the website's "YouTube API Configuration" section
7. The key is stored locally in your browser - never sent to our servers

**Note:** Without an API key, the video aggregator will display demo content and link to Formula1.com for new searches.

## 📁 File Structure

| File | Description |
|------|-------------|
| `index.html` | Main HTML structure with all sections |
| `css/style.css` | Complete stylesheet with responsive design |
| `js/app.js` | All interactivity, animations, video aggregator |
| `assets/images/Logo.png` | T11 TRUTH brand logo |
| `assets/images/hoodies.jpg` | Product image (hoodies collection) |

## 🎨 Features

### Premium Animations
- Canvas-based F1 speed lines and particles in hero
- GSAP ScrollTrigger animations
- Intersection Observer scroll reveals
- Animated stat counters
- Hover effects and transitions

### Lead Generation
- Hero email capture (15% off offer)
- Newsletter signup with country selection
- Product waitlist modal with size selection
- Floating CTA button
- All leads stored in browser localStorage

### Video Aggregator
- Search official Formula 1 YouTube channel
- Embed videos directly via YouTube iframe
- Fallback to Formula1.com links when not found
- Clean responsive grid layout
- Suggestion chips for popular content

### News Section
- Curated F1 news cards with current content
- Links to official Formula1.com articles
- Responsive grid layout
- Category badges

## 🛒 Products

1. **The Paddock Hoodie** - Cream Apricot (£85.00)
2. **The Midnight Race Hoodie** - Black/Red (£90.00)
3. **The Engineered Hoodie** - Off White/Grey (£88.00)

All products feature:
- 100% organic cotton
- 400gsm heavyweight fabric
- Embroidered T11 TRUTH detailing
- UK-based with international shipping

## 📦 Shipping Information

- **Location:** London, United Kingdom
- **Dispatch:** Within 24 hours
- **International:** 50+ countries supported
- **Free Delivery:** On orders over £100

## ⚙️ Customization

### Changing Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --color-red: #e10600;    /* F1 Red */
    --color-black: #0a0a0a;  /* Background */
    --color-cream: #f5f0e8;  /* Accent */
}
```

### Adding Products
Edit the products section in `index.html` and update the `openWaitlist()` function in `js/app.js`.

### Updating News
Edit the news cards in `index.html` with current F1 content.

## 🔒 Privacy

- All API keys stored in browser localStorage only
- Lead data stored locally (export manually or connect to your backend)
- No external tracking scripts included
- YouTube embeds use privacy-enhanced mode

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🏎️ Official F1 Sources Used

- **YouTube:** Formula 1 Official Channel (UCB_qr75-ydFVKSF9Dmo6izg)
- **News Reference:** [Formula1.com](https://www.formula1.com/)
- **Content:** Only embeddable, official sources used

---

**Built for T11 TRUTH F1 Fan Base**
