const fs = require('fs');
const path = require('path');

const POSTS_DIR = path.join(__dirname, '../posts');

// Ensure the posts directory exists
if (!fs.existsSync(POSTS_DIR)) {
    fs.mkdirSync(POSTS_DIR);
}

const formatMarkdown = (content) => {
    if (!content || !content.trim()) return content;
    
    let formatted = content.trim();
    
    // Auto-bold important words (words ending with ! or in all caps)
    formatted = formatted.replace(/\b([A-Z]{2,})\b/g, '**$1**');
    formatted = formatted.replace(/\b(\w+!)\b/g, '**$1**');
    
    // Auto-italicize words with single quotes around them
    formatted = formatted.replace(/'([^']+)'/g, '*$1*');
    
    // Auto-format numbers and percentages
    formatted = formatted.replace(/\b(\d+%)\b/g, '`$1`');
    formatted = formatted.replace(/\b(\d+(?:\.\d+)?)\b/g, '`$1`');
    
    // Auto-emphasize common emphasis words
    const emphasisWords = ['important', 'note', 'remember', 'key', 'critical', 'essential'];
    emphasisWords.forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        formatted = formatted.replace(regex, `**${word}**`);
    });
    
    // Add proper spacing around punctuation
    formatted = formatted.replace(/\s*([,.!?;:])\s*/g, '$1 ');
    
    // Ensure sentences end with proper spacing
    formatted = formatted.replace(/([.!?])\s*([A-Z])/g, '$1  $2');
    
    // Clean up extra spaces
    formatted = formatted.replace(/\s{2,}/g, ' ');
    
    return formatted;
};

const loadPosts = () => {
    try {
        if (!fs.existsSync(POSTS_DIR)) {
            return [];
        }
        
        const files = fs.readdirSync(POSTS_DIR);
        
        const posts = files.map(file => {
            const filePath = path.join(POSTS_DIR, file);
            const stats = fs.statSync(filePath);
            const content = fs.readFileSync(filePath, 'utf8');
            
            return {
                filename: file,
                content: content,
                createdAt: stats.birthtime
            };
        });

        return posts.sort((a, b) => b.createdAt - a.createdAt);
    } catch (error) {
        console.log('Error loading posts:', error.message);
        return [];
    }
};

const savePost = (title, content) => {
    try {
        if (!title || !title.trim()) {
            throw new Error('Title is required');
        }
        
        const date = new Date().toISOString().split('T')[0];
        const slug = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
        const filename = `${slug}.md`;
        
        // Apply automatic markdown formatting
        const formattedContent = formatMarkdown(content);
        
        const fileContent = `---
Title: ${title}
Date: ${date}
---

${formattedContent}`;

        fs.writeFileSync(path.join(POSTS_DIR, filename), fileContent);
        return filename;
    } catch (error) {
        throw new Error(`Failed to save post: ${error.message}`);
    }
};

module.exports = { loadPosts, savePost, POSTS_DIR, formatMarkdown };