const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../../data.json');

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
    'Access-Control-Allow-Methods': 'PUT, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    if (event.httpMethod === 'PUT') {
      const postId = parseInt(event.path.split('/').pop());
      const { liked } = JSON.parse(event.body);

      const data = readData();
      const post = data.posts.find(p => p.id === postId);

      if (!post) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({ success: false, error: 'Post not found' })
        };
      }

      post.likes = liked ? post.likes + 1 : Math.max(0, post.likes - 1);
      writeData(data);

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ success: true, likes: post.likes })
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
