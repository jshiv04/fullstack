# BFHL API - VIT Full Stack Question Paper

A REST API that processes arrays and returns categorized data according to VIT's requirements.

## Features

- **POST /bfhl** endpoint that processes arrays
- Categorizes data into even numbers, odd numbers, alphabets, and special characters
- Returns sum of numbers and concatenated alphabets in alternating caps
- Generates user_id in the format: `{full_name_ddmmyyyy}`
- Handles exceptions gracefully
- Returns all numbers as strings as required

## API Endpoint

```
POST /bfhl
```

## Request Format

```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

## Response Format

```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Customize your details in server.js:**
   - Change `fullName` to your actual name
   - Update `email` to your email
   - Update `roll_number` to your roll number

3. **Run locally:**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Test the API:**
   ```bash
   curl -X POST http://localhost:3000/bfhl \
     -H "Content-Type: application/json" \
     -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
   ```

## Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts and your API will be live!

### Option 2: Railway

1. Push your code to GitHub
2. Connect your repository to Railway
3. Deploy automatically

### Option 3: Render

1. Push your code to GitHub
2. Create a new Web Service on Render
3. Connect your repository
4. Deploy

## Example Test Cases

### Test Case 1
**Input:** `["a", "1", "334", "4", "R", "$"]`
**Expected Output:** Even numbers: ["334", "4"], Odd numbers: ["1"], Sum: "339"

### Test Case 2
**Input:** `["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"]`
**Expected Output:** Even numbers: ["2", "4", "92"], Odd numbers: ["5"], Sum: "103"

### Test Case 3
**Input:** `["A", "ABcD", "DOE"]`
**Expected Output:** Alphabets: ["A", "ABCD", "DOE"], Sum: "0"

## Important Notes

- All numbers are returned as strings
- Alphabets are converted to uppercase
- Special characters include any non-alphanumeric characters
- The `concat_string` returns alphabets in reverse order with alternating caps
- User ID is generated automatically with current date
- API returns status code 200 for successful requests

## Error Handling

The API gracefully handles:
- Invalid input (non-array data)
- Missing data field
- Internal server errors
- Returns appropriate error messages and status codes

## Technologies Used

- Node.js
- Express.js
- CORS middleware
- JSON parsing

## License

MIT License
