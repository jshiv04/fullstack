const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test cases from the requirements
const testCases = [
    {
        name: "Test Case A",
        data: ["a", "1", "334", "4", "R", "$"],
        expected: {
            even_numbers: ["334", "4"],
            odd_numbers: ["1"],
            alphabets: ["A", "R"],
            special_characters: ["$"],
            sum: "339"
        }
    },
    {
        name: "Test Case B",
        data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
        expected: {
            even_numbers: ["2", "4", "92"],
            odd_numbers: ["5"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103"
        }
    },
    {
        name: "Test Case C",
        data: ["A", "ABcD", "DOE"],
        expected: {
            even_numbers: [],
            odd_numbers: [],
            alphabets: ["A", "ABCD", "DOE"],
            special_characters: [],
            sum: "0"
        }
    }
];

async function testAPI() {
    console.log('🚀 Starting API Tests...\n');
    
    for (const testCase of testCases) {
        try {
            console.log(`📋 ${testCase.name}`);
            console.log(`Input: ${JSON.stringify(testCase.data)}`);
            
            const response = await axios.post(`${BASE_URL}/bfhl`, {
                data: testCase.data
            });
            
            console.log(`✅ Status: ${response.status}`);
            console.log(`Response: ${JSON.stringify(response.data, null, 2)}`);
            
            // Validate response structure
            const requiredFields = [
                'is_success', 'user_id', 'email', 'roll_number',
                'odd_numbers', 'even_numbers', 'alphabets',
                'special_characters', 'sum', 'concat_string'
            ];
            
            const missingFields = requiredFields.filter(field => !(field in response.data));
            if (missingFields.length > 0) {
                console.log(`❌ Missing fields: ${missingFields.join(', ')}`);
            } else {
                console.log(`✅ All required fields present`);
            }
            
            // Validate specific values
            if (response.data.sum === testCase.expected.sum) {
                console.log(`✅ Sum matches: ${response.data.sum}`);
            } else {
                console.log(`❌ Sum mismatch. Expected: ${testCase.expected.sum}, Got: ${response.data.sum}`);
            }
            
            console.log('---\n');
            
        } catch (error) {
            console.log(`❌ Error in ${testCase.name}: ${error.message}`);
            if (error.response) {
                console.log(`Response: ${JSON.stringify(error.response.data, null, 2)}`);
            }
            console.log('---\n');
        }
    }
    
    console.log('🏁 Testing completed!');
}

// Test health endpoint
async function testHealth() {
    try {
        console.log('🏥 Testing health endpoint...');
        const response = await axios.get(BASE_URL);
        console.log(`✅ Health check: ${response.status}`);
        console.log(`Response: ${JSON.stringify(response.data, null, 2)}`);
        console.log('---\n');
    } catch (error) {
        console.log(`❌ Health check failed: ${error.message}`);
    }
}

// Run tests
async function runTests() {
    await testHealth();
    await testAPI();
}

// Only run if this file is executed directly
if (require.main === module) {
    runTests().catch(console.error);
}

module.exports = { testAPI, testHealth };
