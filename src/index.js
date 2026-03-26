#!/usr/bin/env node
const inquirer = require("inquirer");
const fs = require("fs");
const path = require("path");
const { loadPosts, savePost, POSTS_DIR, formatMarkdown } = require("./utils");

const args = process.argv.slice(2);
const command = args[0];

if (command === "create") {
  createPost();
} else if (command === "list") {
  listPosts();
} else if (command === "view") {
  viewPost();
} else if (command === "edit") {
  editPost();
} else if (command === "delete") {
  deletePost();
} else {
  console.log("Available commands: create, list, view, edit, delete");
}

async function createPost() {
  try {
    const answers = await inquirer.prompt([
      { name: "title", message: "Enter post title:" },
      { 
        name: "content", 
        message: "Enter post content (single paragraph):",
        type: "input"
      }
    ]);

    if (!answers.title.trim()) {
      return console.log("Error: Title cannot be empty.");
    }

    const filename = savePost(answers.title, answers.content);
    console.log(`✔ Post "${filename}" created successfully!`);
  } catch (error) {
    console.log("Error creating post:", error.message);
  }
}

function listPosts() {
  try {
    const posts = loadPosts();
    if (posts.length === 0) return console.log("Sorry, no posts found.");
    console.log("\nYour Posts:");
    posts.forEach((p) => console.log(`- ${p.filename}`));
  } catch (error) {
    console.log("Error listing posts:", error.message);
  }
}

async function viewPost() {
  try {
    const posts = loadPosts();

    if (posts.length === 0) {
      return console.log("Nothing to read yet. Create a post first!");
    }

    const { selectedPost } = await inquirer.prompt([
      {
        type: "list",
        name: "selectedPost",
        message: "Select a post to read:",
        choices: posts.map((p) => p.filename),
      },
    ]);

    const postData = posts.find((p) => p.filename === selectedPost);

    if (!postData) {
      return console.log("Error: Post not found.");
    }

    console.log(`\n--- Reading: ${selectedPost} ---`);
    console.log(postData.content);
    console.log("\n--- End of Post ---\n");
  } catch (error) {
    console.log("Error viewing post:", error.message);
  }
}

async function deletePost() {
  try {
    const posts = loadPosts();
    if (posts.length === 0) {
      return console.log("No posts available to delete.");
    }
    const { targetFile, confirmDelete } = await inquirer.prompt([
      {
        type: "list",
        name: "targetFile",
        message: "Which post would you like to delete?",
        choices: posts.map((p) => p.filename),
      },
      {
        type: "confirm",
        name: "confirmDelete",
        message: "Are you sure you want to delete this post?",
      },
    ]);
    if (targetFile && confirmDelete) {
      const filePath = path.join(POSTS_DIR, targetFile);
      fs.unlinkSync(filePath);
      console.log("Post deleted successfully!");
    } else {
      console.log("Deletion cancelled.");
    }
  } catch (error) {
    console.log("Error deleting post:", error.message);
  }
}

async function editPost() {
  try {
    const posts = loadPosts();
    
    if (posts.length === 0) {
      return console.log("No posts available to edit.");
    }

    const { targetFile } = await inquirer.prompt([
      {
        type: "list",
        name: "targetFile",
        message: "Which post would you like to edit?",
        choices: posts.map((p) => p.filename),
      },
    ]);

    const postData = posts.find((p) => p.filename === targetFile);
    
    if (!postData) {
      return console.log("Error: Post not found.");
    }

    // Extract title from frontmatter
    const contentLines = postData.content.split('\n');
    let title = "";
    let contentStart = 0;
    
    for (let i = 0; i < contentLines.length; i++) {
      if (contentLines[i].startsWith('title:')) {
        title = contentLines[i].replace('title:', '').trim();
        contentStart = i + 3; // Skip --- and empty line
        break;
      }
    }

    const currentContent = contentLines.slice(contentStart).join('\n').trim();

    console.log(`\n--- Current content of "${targetFile}" ---`);
    console.log(currentContent);
    console.log("--- End of current content ---\n");

    const { newTitle, newContent } = await inquirer.prompt([
      {
        name: "newTitle",
        message: "Enter new title:",
        type: "input",
        default: title
      },
      {
        name: "newContent",
        message: "Enter new content (single paragraph):",
        type: "input",
        default: currentContent
      }
    ]);

    // Update the file with new title and content
    const formattedContent = formatMarkdown(newContent);
    const fileContent = `---
title: ${newTitle}
date: ${new Date().toISOString().split('T')[0]}
---

${formattedContent}`;

    fs.writeFileSync(path.join(POSTS_DIR, targetFile), fileContent);
    console.log(`✔ Post "${targetFile}" updated successfully!`);
  } catch (error) {
    console.log("Error editing post:", error.message);
  }
}
