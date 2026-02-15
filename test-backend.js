// Test script untuk cek koneksi ke backend API
const testBackendConnection = async () => {
    const apiUrl = 'http://localhost:3000/api/v1/auth/login';

    console.log('🔍 Testing backend connection...');
    console.log('📍 API URL:', apiUrl);
    console.log('');

    // Test credentials - ganti dengan akun yang benar
    const testCredentials = {
        email: 'client@gmail.com', // GANTI DENGAN EMAIL YANG BENAR
        password: 'Client123#'     // GANTI DENGAN PASSWORD YANG BENAR
    };

    try {
        console.log('📤 Sending request...');
        console.log('📧 Email:', testCredentials.email);

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testCredentials),
        });

        console.log('');
        console.log('📡 Response Status:', response.status, response.statusText);
        console.log('');

        const data = await response.json();
        console.log('📦 Response Data:');
        console.log(JSON.stringify(data, null, 2));
        console.log('');

        if (response.ok) {
            console.log('✅ Backend is working correctly!');
            console.log('');
            console.log('Response structure check:');
            console.log('- Has user object:', !!data.user);
            console.log('- Has user.id:', !!data.user?.id);
            console.log('- Has user.email:', !!data.user?.email);
            console.log('- Has user.username:', !!data.user?.username);
            console.log('- Has user.role:', !!data.user?.role);
            console.log('- Has access_token:', !!data.access_token);
        } else {
            console.log('❌ Backend returned error');
            console.log('Error message:', data.message || data.error || 'Unknown error');
        }

    } catch (error) {
        console.log('');
        console.log('💥 Connection Error!');
        console.log('Error:', error.message);
        console.log('');
        console.log('Possible causes:');
        console.log('1. Backend is not running on port 5000');
        console.log('2. Backend URL is incorrect');
        console.log('3. Network/firewall issue');
        console.log('');
        console.log('Please make sure your NestJS backend is running with:');
        console.log('  npm run start:dev');
    }
};

testBackendConnection();
