# Freedom Wall API Documentation

This document describes how to extend the Freedom Wall with serverless backend functions (optional).

## Current Implementation

The app currently uses **localStorage** for data persistence:
- ✅ Works offline
- ✅ No server required
- ⚠️ Data is per-browser only
- ⚠️ Limited to ~5-10MB

## Backend Integration (Optional)

To add persistent storage across devices, you can integrate serverless functions.

### API Endpoints (Example)

#### GET /api/posts
Fetch all posts with comments and likes.

**Request**:
```bash
GET /api/posts
```

**Response** (200 OK):
```json
{
  "success": true,
  "posts": [
    {
      "id": 1,
      "title": "Sample Post",
      "content": "Post content here",
      "author": "Anonymous",
      "timestamp": "2025-12-19T10:00:00Z",
      "likes": 5,
      "comments": [
        {
          "id": 101,
          "author": "Commenter",
          "content": "Great post!",
          "timestamp": "2025-12-19T11:00:00Z"
        }
      ]
    }
  ]
}
```

#### POST /api/posts
Create a new post.

**Request**:
```json
{
  "title": "My Post Title",
  "content": "Post content goes here",
  "author": "Display Name or null for Anonymous"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "post": {
    "id": 123456789,
    "title": "My Post Title",
    "content": "Post content goes here",
    "author": "Display Name",
    "timestamp": "2025-12-19T10:00:00Z",
    "likes": 0,
    "comments": []
  }
}
```

#### PUT /api/posts/:id/like
Add or remove a like on a post.

**Request**:
```json
{
  "liked": true
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "likes": 6
}
```

#### POST /api/posts/:id/comments
Add a comment to a post.

**Request**:
```json
{
  "author": "Commenter Name",
  "content": "Comment text"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "comment": {
    "id": 201,
    "author": "Commenter Name",
    "content": "Comment text",
    "timestamp": "2025-12-19T11:00:00Z"
  }
}
```

#### DELETE /api/posts/:id (Optional)
Delete a post (requires authentication).

#### DELETE /api/posts/:postId/comments/:commentId (Optional)
Delete a comment (requires authentication).

## Implementation Examples

### Using Vercel Functions

1. Create `api/posts.js`:

```javascript
export default async function handler(req, res) {
  if (req.method === 'GET') {
    // Read from database
    res.status(200).json({ posts: [] });
  } else if (req.method === 'POST') {
    // Create new post
    res.status(201).json({ post: {} });
  }
}
```

2. Create `api/posts/[id]/like.js`:

```javascript
export default async function handler(req, res) {
  const { id } = req.query;
  
  if (req.method === 'PUT') {
    // Update like count
    res.status(200).json({ likes: 5 });
  }
}
```

### Using Netlify Functions

1. Create `netlify/functions/posts.js`:

```javascript
exports.handler = async (event) => {
  if (event.httpMethod === 'GET') {
    return {
      statusCode: 200,
      body: JSON.stringify({ posts: [] })
    };
  }
};
```

### Using Firebase (Alternative)

```javascript
// Initialize Firebase
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const db = getFirestore(app);

// Add a post
async function addPost(title, content, author) {
  await addDoc(collection(db, 'posts'), {
    title,
    content,
    author,
    timestamp: new Date(),
    likes: 0,
    comments: []
  });
}
```

## Database Schema

### Posts Collection
```
{
  _id: ObjectId,
  title: String,
  content: String,
  author: String (or "Anonymous"),
  timestamp: DateTime,
  likes: Number,
  comments: Array<Comment>
}
```

### Comments Subdocument
```
{
  _id: ObjectId,
  author: String (or "Anonymous"),
  content: String,
  timestamp: DateTime
}
```

## Migration from localStorage

To migrate existing data to a backend:

```javascript
async function migrateData() {
  const posts = JSON.parse(localStorage.getItem('freedomwallPosts'));
  
  for (const post of posts) {
    const response = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post)
    });
  }
  
  localStorage.clear();
}
```

## Error Handling

All API responses should follow this format:

**Success**:
```json
{
  "success": true,
  "data": { /* response data */ }
}
```

**Error**:
```json
{
  "success": false,
  "error": "Error message here",
  "code": "ERROR_CODE"
}
```

## Rate Limiting Recommendations

- 10 posts per hour per IP
- 5 comments per minute per IP
- 1 like per second per IP

## Security Considerations

- ✅ Validate all input on server
- ✅ Sanitize HTML to prevent XSS
- ✅ Use CORS for cross-origin requests
- ✅ Implement rate limiting
- ✅ Log suspicious activities
- ✅ Use environment variables for secrets
- ✅ Enable HTTPS only
- ✅ Consider authentication for deletions

## Next Steps

1. Choose your backend (Vercel Functions, Netlify Functions, Firebase, etc.)
2. Implement the API endpoints above
3. Update `app.js` to call the APIs instead of using localStorage
4. Test thoroughly before deployment
5. Monitor usage and performance
