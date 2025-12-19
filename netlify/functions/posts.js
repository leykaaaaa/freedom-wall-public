const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../data.json');

function readData() {
  try {
    const data = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { posts: [] };
  }
}

function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    if (event.httpMethod === 'GET') {
      const data = readData();
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ posts: data.posts || [] })
      };
    }

    if (event.httpMethod === 'POST') {
      const { title, content, author } = JSON.parse(event.body);

      if (!title || !content) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ success: false, error: 'Title and content are required' })
        };
      }

      const data = readData();
      const newPost = {
        id: Date.now(),
        title: title,
        content: content,
        author: author || 'Anonymous',
        timestamp: new Date().toISOString(),
        likes: 0,
        liked: false,
        comments: []
      };

      data.posts.unshift(newPost);
      writeData(data);

      return {
        statusCode: 201,
        headers,
        body: JSON.stringify({ success: true, post: newPost })
      };
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ success: false, error: 'Method not allowed' })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ success: false, error: 'Internal server error' })
    };
  }
};
