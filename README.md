# 🖼️ OG Image Generator for Tigray Organizations

Dynamic Open Graph image generator for **ternafit.org**, **dungoenergy.org**, and **anenitigray.org**.

Built with Next.js 15, Edge Runtime, and Tailwind CSS - deployable to Vercel in 60 seconds.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to use the interactive generator.

---

## 🎯 Pre-Configured Templates

### 1️⃣ **Ternafit** (Community & Advocacy)

```
Title: Ternafit
Description: Supporting the Tigrean community through information, awareness, and action
Background: #8b0000 (Deep Red)
Text: #ffffff (White)
```

**Generated URL:**
```
/api/og?title=Ternafit&description=Supporting+the+Tigrean+community+through+information,+awareness,+and+action&bgColor=%238b0000&textColor=%23ffffff
```

**HTML Meta Tag:**
```html
<meta property="og:image" content="https://your-domain.vercel.app/api/og?title=Ternafit&description=Supporting+the+Tigrean+community+through+information,+awareness,+and+action&bgColor=%238b0000&textColor=%23ffffff" />
```

---

### 2️⃣ **Dungo Energy** (Solar & Innovation)

```
Title: Dungo Energy
Description: Clean energy solutions for sustainable communities
Background: #00566b (Solar Blue)
Text: #ffffff (White)
```

**Generated URL:**
```
/api/og?title=Dungo+Energy&description=Clean+energy+solutions+for+sustainable+communities&bgColor=%2300566b&textColor=%23ffffff
```

**HTML Meta Tag:**
```html
<meta property="og:image" content="https://your-domain.vercel.app/api/og?title=Dungo+Energy&description=Clean+energy+solutions+for+sustainable+communities&bgColor=%2300566b&textColor=%23ffffff" />
```

---

### 3️⃣ **Aneni Tigray** (Awareness & Voice)

```
Title: Aneni Tigray
Description: Raising awareness and amplifying the voice of Tigray
Background: #000000 (Black)
Text: #f5c542 (Gold)
```

**Generated URL:**
```
/api/og?title=Aneni+Tigray&description=Raising+awareness+and+amplifying+the+voice+of+Tigray&bgColor=%23000000&textColor=%23f5c542
```

**HTML Meta Tag:**
```html
<meta property="og:image" content="https://your-domain.vercel.app/api/og?title=Aneni+Tigray&description=Raising+awareness+and+amplifying+the+voice+of+Tigray&bgColor=%23000000&textColor=%23f5c542" />
```

---

## 📦 Deployment

### Deploy to Vercel (Recommended)

1. Push this repo to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Connect your GitHub repo
5. Deploy (zero config needed!)

Your OG generator will be live at: `https://your-project.vercel.app`

### Alternative: Deploy to Netlify

```bash
npm run build
```

Upload the `.next` folder or connect via Git.

---

## 🔧 API Usage

### Endpoint

```
GET /api/og
```

### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `title` | string | No | "ADS Tigray" | Main heading text |
| `description` | string | No | "Open Graph..." | Subtitle text |
| `bgColor` | hex | No | "#0070f3" | Background color |
| `textColor` | hex | No | "#ffffff" | Text color |

### Example Request

```
https://your-domain.vercel.app/api/og?title=Hello+World&description=This+is+a+test&bgColor=%23ff0000&textColor=%23ffffff
```

---

## 📐 Image Specifications

- **Dimensions:** 1200 × 630 pixels
- **Format:** PNG
- **Aspect Ratio:** 1.91:1 (perfect for Facebook, LinkedIn, X/Twitter)
- **Runtime:** Edge (< 50ms generation time)

---

## ✅ Testing Your OG Images

Before deploying to production, test with these official validators:

1. **[Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)**  
   Shows how your OG image appears on Facebook/Meta

2. **[LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)**  
   Validates professional network previews

3. **[X (Twitter) Card Validator](https://cards-dev.twitter.com/validator)**  
   Tests Twitter card rendering

---

## 💡 Pro Tips

### URL Encoding

Always encode special characters:
- Spaces: `+` or `%20`
- `#`: `%23`
- `&`: `%26`

### Per-Page Implementation

Set unique OG images for different pages:

```html
<!-- Homepage -->
<meta property="og:image" content="https://your-domain.vercel.app/api/og?title=Home&..." />

<!-- About Page -->
<meta property="og:image" content="https://your-domain.vercel.app/api/og?title=About&..." />
```

### WordPress Integration

Add to your theme's `functions.php`:

```php
function custom_og_image() {
    if (is_single()) {
        $title = get_the_title();
        $desc = get_the_excerpt();
        $og_url = "https://your-domain.vercel.app/api/og?title=" . urlencode($title) . "&description=" . urlencode($desc) . "&bgColor=%238b0000&textColor=%23ffffff";
        echo '<meta property="og:image" content="' . $og_url . '" />';
    }
}
add_action('wp_head', 'custom_og_image');
```

### Django/Python Integration

```python
from urllib.parse import urlencode

def generate_og_url(title, description, bg_color="#8b0000", text_color="#ffffff"):
    params = {
        'title': title,
        'description': description,
        'bgColor': bg_color,
        'textColor': text_color
    }
    return f"https://your-domain.vercel.app/api/og?{urlencode(params)}"
```

### React/Next.js Integration

```jsx
import Head from 'next/head';

export default function Page() {
  const ogImage = `/api/og?title=${encodeURIComponent('Page Title')}&description=${encodeURIComponent('Description')}&bgColor=%238b0000&textColor=%23ffffff`;
  
  return (
    <>
      <Head>
        <meta property="og:image" content={`https://your-domain.vercel.app${ogImage}`} />
      </Head>
      {/* Page content */}
    </>
  );
}
```

---

## 🎨 Customization

### Modify the OG Image Template

Edit `app/api/og/route.tsx` to:
- Add logos
- Change fonts
- Add gradients
- Include patterns/backgrounds

### Add More Templates

Update `app/page.tsx` to add more quick-example buttons.

---

## 🛠️ Tech Stack

- **Next.js 15** - React framework
- **Edge Runtime** - Lightning-fast image generation
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Vercel OG** - Image generation library

---

## 📄 License

MIT

---

## 🤝 Contributing

Pull requests welcome! For major changes, open an issue first.

---

## 📧 Support

Built for ADS Tigray client projects. For issues or feature requests, contact the development team.

---

**🚀 Deploy once. Use everywhere. OG images that actually work.**
