# Endpoint Receiver

A simple API endpoint that accepts POST requests with JSON data and API key authentication. Deployed on Vercel for free 24/7 hosting.

## Features

- ✅ Accepts POST requests with any JSON payload
- ✅ API key authentication via `X-API-Key` header
- ✅ Returns success/error messages
- ✅ Runs 24/7 without your computer
- ✅ Free hosting on Vercel

## Setup

### 1. Install Vercel CLI (optional, for local testing)

```bash
npm install -g vercel
```

### 2. Set API Key in Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Create a new project (or use existing)
3. Go to **Settings** > **Environment Variables**
4. Add a new variable:
   - **Key**: `API_KEY`
   - **Value**: Your secret API key (e.g., `my-secret-key-123`)
   - **Environment**: Production, Preview, Development (select all)
5. Click **Save**

### 3. Deploy

**Option A: Using Vercel CLI**
```bash
vercel
```

**Option B: Using GitHub**
1. Push this code to a GitHub repository
2. Import the project in Vercel dashboard
3. Connect your GitHub repository
4. Vercel will auto-deploy on every push

## Usage

Once deployed, your endpoint will be available at:
```
https://your-project-name.vercel.app/api/endpoint
```

### Example Request

Using `curl`:
```bash
curl -X POST https://your-project-name.vercel.app/api/endpoint \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-secret-api-key-123" \
  -d '{"message": "Hello, World!", "data": {"key": "value"}}'
```

Using JavaScript:
```javascript
fetch('https://your-project-name.vercel.app/api/endpoint', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': 'your-secret-api-key-123'
  },
  body: JSON.stringify({
    message: 'Hello, World!',
    data: { key: 'value' }
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

Using Python:
```python
import requests

url = 'https://your-project-name.vercel.app/api/endpoint'
headers = {
    'Content-Type': 'application/json',
    'X-API-Key': 'your-secret-api-key-123'
}
data = {
    'message': 'Hello, World!',
    'data': {'key': 'value'}
}

response = requests.post(url, json=data, headers=headers)
print(response.json())
```

### Success Response

```json
{
  "success": true,
  "message": "JSON data received successfully",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Error Responses

**401 Unauthorized** (invalid/missing API key):
```json
{
  "error": "Unauthorized",
  "message": "Invalid or missing API key"
}
```

**405 Method Not Allowed** (wrong HTTP method):
```json
{
  "error": "Method not allowed",
  "message": "Only POST requests are accepted"
}
```

**400 Bad Request** (invalid JSON):
```json
{
  "error": "Invalid JSON",
  "message": "Request body must be valid JSON"
}
```

## Local Development

To test locally:

1. Install dependencies (not required, but useful for Vercel CLI):
```bash
npm install
```

2. Set environment variable:
```bash
export API_KEY=your-secret-api-key-123
```

3. Run Vercel dev server:
```bash
vercel dev
```

4. Test the endpoint:
```bash
curl -X POST http://localhost:3000/api/endpoint \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-secret-api-key-123" \
  -d '{"test": "data"}'
```

## Notes

- The API key must be sent in the `X-API-Key` header
- Only POST requests are accepted
- Any valid JSON payload will be accepted
- No data is stored or persisted - the endpoint just validates and returns success
