export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      error: 'Method not allowed',
      message: 'Only POST requests are accepted' 
    });
  }

  // Check for API key in header (case-insensitive)
  const apiKey = req.headers['x-api-key'] || req.headers['X-API-Key'];
  const expectedApiKey = process.env.API_KEY?.trim();

  if (!expectedApiKey) {
    return res.status(500).json({ 
      error: 'Server configuration error',
      message: 'API key not configured on server' 
    });
  }

  if (!apiKey || apiKey.trim() !== expectedApiKey) {
    return res.status(401).json({ 
      error: 'Unauthorized',
      message: 'Invalid or missing API key' 
    });
  }

  // Parse JSON body
  let jsonData;
  try {
    jsonData = req.body;
    // If body is already parsed, use it; otherwise it's already JSON
    if (typeof jsonData === 'string') {
      jsonData = JSON.parse(jsonData);
    }
  } catch (error) {
    return res.status(400).json({ 
      error: 'Invalid JSON',
      message: 'Request body must be valid JSON' 
    });
  }

  // Success response
  return res.status(200).json({ 
    success: true,
    message: 'JSON data received successfully',
    timestamp: new Date().toISOString()
  });
}
