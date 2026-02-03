# RoastMyFace 🔥

> Upload your photo. Get destroyed. AI has no chill.

A viral AI photo roast generator that delivers savage, hilarious roasts based on your uploaded photos.

## Features

- 🔥 **AI-Powered Roasts** - 50+ savage roasts that'll make you question your life choices
- 📸 **Photo Upload** - Drag & drop or click to upload
- 📱 **Mobile-First** - Works perfectly on any device
- 🎯 **Shareable Results** - Share on Twitter, copy link, or download image
- 👥 **Referral System** - Track friends you've roasted
- 📧 **Waitlist** - Join the waitlist for RoastMyFace Pro

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, animations, glassmorphism
- **Vanilla JavaScript** - No dependencies, pure performance
- **Google Fonts** - Inter typeface

## Getting Started

1. Clone the repository:
```bash
git clone https://github.com/randytorres/roastmyface.git
```

2. Open `index.html` in your browser, or serve with any static server:
```bash
npx serve .
```

3. That's it! No build step required.

## Deployment

### GitHub Pages
1. Go to Settings → Pages
2. Select "Deploy from a branch"
3. Choose `main` branch and `/ (root)`
4. Your site will be live at `https://randytorres.github.io/roastmyface/`

### Netlify
Drag and drop the folder to [Netlify](https://app.netlify.com/drop)

### Vercel
```bash
npx vercel
```

## File Structure

```
roastmyface/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles (dark mode, animations)
├── js/
│   └── app.js          # Application logic
├── assets/             # Images and assets
├── README.md           # This file
├── LAUNCH-TWEETS.md    # Twitter launch thread
├── LAUNCH-REDDIT.md    # Reddit post copy
└── LAUNCH-PH.md        # Product Hunt copy
```

## Connecting Real AI

To connect a real AI API for dynamic roasts:

1. Replace the `getRandomRoast()` function in `app.js` with an API call:

```javascript
async function generateAIRoast(imageBase64) {
    const response = await fetch('YOUR_API_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageBase64 })
    });
    const data = await response.json();
    return data.roast;
}
```

2. Supported AI providers:
   - OpenAI GPT-4 Vision
   - Anthropic Claude 3
   - Google Gemini Pro Vision

## License

MIT License - feel free to use, modify, and distribute.

## Credits

Built with 🔥 by the RoastMyFace team.

---

**Warning:** All roasts are AI-generated and meant for entertainment. Please don't sue us. 😅
