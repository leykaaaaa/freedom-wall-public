# 🕊️ Freedom Wall - Blog System

A modern, responsive Freedom Wall Blog system built with vanilla HTML, CSS, and JavaScript. Share your thoughts freely and anonymously with dark/light mode support.

## ✨ Features

- **Anonymous Posting**: Post freely with or without a display name
- **Blog-Style Posts**: Each post includes title, content, author, and timestamp
- **Dark/Light Mode**: Toggle between themes with automatic localStorage persistence
- **Like System**: Like/unlike posts with dynamic count updates
- **Comment Section**: Add comments to any post, comments are stored per post
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **No Database Required**: Uses localStorage for data persistence or can integrate with serverless functions

## 🎯 Core Features

### Freedom Wall Posting
- Users can post without login or authentication
- Posts can be anonymous or use an optional display name
- Post content is limited to 2000 characters
- Real-time character count display

### Blog-Style Posts
Each post displays:
- 📝 Title (up to 100 characters)
- 📄 Content (formatted text with line breaks)
- 👤 Author name (or "Anonymous")
- 🕐 Date & time posted (relative time display)

### Dark/Light Mode
- Smooth theme switching with CSS variables
- Theme preference saved in localStorage
- Beautiful dark palette for comfortable reading
- Smooth transitions between themes

### Like System
- Heart icon button for liking/unliking posts
- Dynamic like count updates
- Like state persists across sessions
- Visual feedback with animations

### Comment Section
- Modal popup for viewing and adding comments
- Comments can be anonymous or named
- Timestamp for each comment
- Unlimited comments per post

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Storage**: localStorage (browser) or JSON file
- **Deployment**: Vercel or Netlify ready

## 📁 Project Structure

```
freedomwall/
├── index.html          # Main HTML file
├── styles.css          # Styling with CSS variables
├── app.js              # Vanilla JavaScript logic
├── data.json           # JSON database (sample data)
├── package.json        # Project metadata
├── vercel.json         # Vercel deployment config
├── netlify.toml        # Netlify deployment config
└── README.md           # This file
```

## 🚀 Getting Started

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/freedomwall.git
   cd freedomwall
   ```

2. **Start a local server** (choose one):
   
   Using Python:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   Using Node.js (if installed):
   ```bash
   npm run start
   # or
   npx http-server -p 8000
   ```
   
   Using PHP:
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

## 📱 Usage

### Creating a Post
1. Fill in the "Post Title" field
2. Write your content in the "Content" textarea
3. (Optional) Enter your display name - leave blank for "Anonymous"
4. Click "Post" to publish

### Liking a Post
- Click the heart icon (🤍/❤️) to like/unlike any post
- The like count updates instantly

### Adding a Comment
1. Click the "💬 Comments" button on any post
2. Enter your name (optional) - leave blank for "Anonymous"
3. Write your comment in the textarea
4. Click "Add Comment" to submit

### Switching Themes
- Click the theme icon (🌙/☀️) in the header
- Your preference is saved automatically

## 💾 Data Storage

### Default (Browser Storage)
The application uses `localStorage` by default:
- **Advantages**: No backend required, works offline
- **Limitations**: Data is per-browser (not synced across devices)
- **Storage Limit**: Usually 5-10MB per domain

### Persistent Storage (Optional)
To add backend persistence:
1. Store data in a JSON file on the server
2. Use serverless functions (Vercel/Netlify Functions)
3. Connect to a database like Firebase, MongoDB, or Supabase

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Follow prompts** and your site will be live!

### Deploy to Netlify

#### Option 1: Using Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy
```

#### Option 2: Drag & Drop
1. Go to [netlify.com](https://netlify.com)
2. Sign up or log in
3. Drag and drop your project folder
4. Your site is live!

#### Option 3: Connect GitHub
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Netlify auto-deploys on every push

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css`:

```css
:root {
    --accent-color: #6366f1;        /* Primary color */
    --text-primary: #333333;        /* Text color */
    --bg-secondary: #f5f5f5;        /* Background */
    /* More variables... */
}
```

### Change Fonts
Modify the `font-family` in the `body` selector:

```css
body {
    font-family: 'Your Font Name', sans-serif;
}
```

### Adjust Layout
- Max-width: Change `.container { max-width: 800px; }` value
- Spacing: Modify padding/margin values
- Responsive breakpoints: Edit media queries at the bottom

## 🔐 Security Notes

- HTML is properly escaped to prevent XSS attacks
- User input is validated before submission
- Comments and posts are stored safely
- No sensitive data is transmitted

## 🐛 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Performance

- **Lightweight**: ~50KB total (uncompressed)
- **Fast Loading**: No dependencies or frameworks
- **Smooth Animations**: CSS transitions and keyframes
- **Optimized**: Minification recommended for production

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🚀 Future Enhancements

- [ ] Image upload support
- [ ] Post editing and deletion
- [ ] User authentication (optional)
- [ ] Search and filter functionality
- [ ] Categories/tags for posts
- [ ] Rich text editor
- [ ] Email notifications
- [ ] Social sharing buttons
- [ ] Advanced analytics
- [ ] Post pinning/featuring

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

## 🙏 Credits

Built with ❤️ using vanilla web technologies.

---

**Made with care for freedom of expression** 🕊️
