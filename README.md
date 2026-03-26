# Quill CLI - A Simple Blog Command Line Tool

## What is Quill?

Quill is a lightweight command-line interface (CLI) tool designed for managing personal blog posts directly from your terminal. It provides a simple and efficient way to create, view, list, and delete blog posts stored as markdown files with frontmatter.

## Features

- **Create** - Generate new blog posts with title and content
- **List** - View all your blog posts sorted by creation date
- **View** - Read specific blog posts in an interactive format
- **Edit** - Modify existing blog post title and content
- **Delete** - Remove unwanted blog posts with confirmation

## Installation

1. Clone or download the Quill CLI project
2. Run `npm install` to install dependencies
3. Run `npm link` to create the global `ink` command

## Usage

After installing, you can use the following commands:

### Creating a Post
```bash
ink create
```
This will prompt you to enter:
- Post title
- Post content (single paragraph format)

**Strict Paragraph Concept:**
Quill enforces a simple, focused writing approach by limiting each post to a single, continuous paragraph. This design choice encourages:
- Concise, focused thoughts
- Better readability 
- Streamlined content management
- Faster writing and editing

Each post should contain one complete thought or idea in a single paragraph without line breaks or complex formatting.

**Automatic Markdown Formatting:**
Quill automatically applies markdown formatting to your content:
- **Bold text** for words in ALL CAPS or ending with !
- *Italic text* for words in single quotes
- `Code formatting` for numbers and percentages
- **Emphasis** for important words (important, note, remember, key, critical, essential)
- Proper spacing around punctuation
- Clean sentence structure

### Listing All Posts
```bash
ink list
```
It shows all your blog posts in chronological order (newest first)

### Viewing a Post
```bash
ink view
```
It displays an interactive list of your posts to select and read

### Editing a Post
```bash
ink edit
```
This allows you to modify existing post content:
- Shows a list of your posts to select from
- Displays the current content of the selected post
- Prompts you to enter new title (with current title as default)
- Prompts you to enter new content (single paragraph format)
- Updates the post with the new title and content
- Automatically updates the modification date

### Deleting a Post
```bash
ink delete
```
Shows your posts with a confirmation prompt before deletion

## Storage

Blog posts are stored as markdown files in the `/posts` directory with YAML frontmatter containing:
- Title
- Publication date

Each post filename is automatically generated from the title (slugified) with a `.md` extension.

## Quill's Key Features

- Built with Node.js
- Uses inquirer.js for interactive command-line prompts
- Stores posts in markdown format with frontmatter
- File system-based storage for simplicity and portability

## NPM Scripts

You can also use npm scripts instead of the global `ink` command:
```bash
npm run create    # Create a post
npm run list      # List posts
npm run view      # View posts
npm run edit      # Edit posts
npm run delete    # Delete posts
```
