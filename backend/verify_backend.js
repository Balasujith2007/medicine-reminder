const axios = require('axios');

const API_URL = 'http://localhost:5000/api';
let token = '';
let medicineId = '';

const testUser = {
    email: `test${Date.now()}@example.com`,
    password: 'password123'
};

const testMedicine = {
    name: 'Aspirin',
    dosage: '100mg',
    frequency: ['08:00', '20:00'],
    startDate: new Date().toISOString(),
    type: 'Tablet'
};

async function runTests() {
    try {
        console.log('1. Registering User...');
        await axios.post(`${API_URL}/auth/register`, testUser);
        console.log('✅ Registered');

        console.log('2. Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, testUser);
        token = loginRes.data.token;
        console.log('✅ Logged In');

        console.log('3. Adding Medicine...');
        const addRes = await axios.post(`${API_URL}/medicines`, testMedicine, {
            headers: { 'Authorization': token }
        });
        medicineId = addRes.data._id;
        console.log('✅ Medicine Added');

        console.log('4. Fetching Medicines...');
        const getRes = await axios.get(`${API_URL}/medicines`, {
            headers: { 'Authorization': token }
        });
        if (getRes.data.length === 0) throw new Error('No medicines found');
        console.log(`✅ Fetched ${getRes.data.length} medicines`);

        console.log('5. Deleting Medicine...');
        await axios.delete(`${API_URL}/medicines/${medicineId}`, {
            headers: { 'Authorization': token }
        });
        console.log('✅ Medicine Deleted');

        console.log('🎉 ALL BACKEND TESTS PASSED');
    } catch (err) {
        console.error('❌ TEST FAILED:', err.response ? err.response.data : err.message);
        process.exit(1);
    }
}

// Wait for server to start roughly
setTimeout(runTests, 3000);
