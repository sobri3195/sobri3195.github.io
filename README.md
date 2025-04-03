# Pegasus Hacker 🐴

A modern, terminal-style blog platform for sharing advanced security research and hacking techniques.

## Features

### Core Features
- **Terminal-Style Theme**: Dark mode with green text for that authentic hacker vibe
- **CRUD Operations**: Create, read, update, and delete articles
- **Admin Authentication**: Secure admin access with keyboard shortcut (Ctrl+Shift+A)
- **Password Protected Articles**: Share exclusive content with password protection
- **Multilingual Support**: English and Indonesian language support
- **Responsive Design**: Works on desktop and mobile devices

### Content Management
- **Tags & Categories**: Organize articles with tags and categories
- **Featured Images**: Add eye-catching images to your articles
- **Draft Mode**: Save articles as drafts before publishing
- **Scheduled Publishing**: Set future publish dates for articles
- **Article Views Counter**: Track reader engagement
- **Related Articles**: Show similar content based on tags and categories

### User Experience
- **Dark/Light Mode**: Toggle between dark and light themes
- **Terminal Mode**: Enhanced terminal-style reading experience
- **Search Engine**: Real-time search across articles
- **Archive by Date**: Browse articles by month and year
- **Bookmark Articles**: Save articles for later reading
- **Export to PDF**: Download articles as PDF files

### Technical Features
- **SEO Optimization**: Meta tags and canonical links
- **Google AdSense Integration**: Monetize your content
- **LocalStorage Storage**: Client-side data persistence
- **Progressive Web App**: Install as a mobile app
- **Markdown Support**: Write content in Markdown format

## Getting Started

1. Clone the repository:
```bash
git clone https://github.com/sobri3195/pegasus-hacker.git
cd pegasus-hacker
```

2. Open `index.html` in your browser to view articles.

3. To access admin features:
   - Press `Ctrl+Shift+A` to toggle admin mode
   - The "New Article" button will appear in the navigation
   - You can now create, edit, and delete articles

## File Structure

```
pegasus-hacker/
├── index.html          # Home page with article list
├── article.html        # Single article view
├── new.html           # Create new article
├── edit.html          # Edit existing article
├── styles.css         # Main stylesheet
├── assets/
│   └── logo.svg       # Website logo
└── scripts/
    ├── main.js        # Main JavaScript functionality
    └── crud.js        # CRUD operations and data management
```

## Article Structure

```javascript
{
    id: string,                 // Unique article ID
    slug: string,               // URL-friendly title
    title: string,              // Article title
    content: string,            // Article content
    summary: string,            // Short description
    date: string,               // Creation date
    publishDate: string,        // Scheduled publish date
    tags: string[],             // Article tags
    category: string,           // Article category
    password: string,           // Optional password protection
    isPasswordProtected: boolean, // Password protection status
    featuredImage: string,      // Featured image URL
    views: number,              // View count
    isDraft: boolean,          // Draft status
    language: string,           // Article language (en/id)
    relatedArticles: string[]   // Related article IDs
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by terminal-style interfaces and hacker aesthetics
- Built with vanilla JavaScript for simplicity and performance
- Uses localStorage for client-side data persistence
- Google AdSense integration for monetization

## Support

If you find this project helpful, consider supporting its development:

1. Star the repository
2. Share with others
3. Report issues and suggest improvements
4. Contribute code or documentation

## Security

This is a static website with client-side storage. For production use:

1. Replace localStorage with a proper backend database
2. Implement proper authentication
3. Add CSRF protection
4. Use HTTPS
5. Sanitize user input
6. Implement rate limiting

## Roadmap

- [ ] Add user authentication
- [ ] Implement comments system
- [ ] Add social sharing
- [ ] Implement newsletter
- [ ] Add analytics
- [ ] Improve SEO
- [ ] Add more languages
- [ ] Implement caching
- [ ] Add offline support
- [ ] Improve performance

## Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/sobri3195/pegasus-hacker](https://github.com/sobri3195/pegasus-hacker)

## ✍️ Penulis
Letda Kes dr. Sobri, S.Kom
- 📧 muhammadsobrimaulana31@gmail.com
- 🔗 [GitHub](https://github.com/sobri3195)
- ☕ [Donasi](https://lynk.id/muhsobrimaulana) 