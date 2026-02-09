const generator = require('generate-password');

function generateRandomPassword() {
    const password = generator.generate({
        length: 12,
        numbers: true,
        symbols: true,
        uppercase: true,
        lowercase: true,
        excludeSimilarCharacters: true,
    });
    
    console.log('Generated Password:', password);
    return password;
}

// Generate and display a password
generateRandomPassword();

// You can also generate multiple passwords
console.log('\nMultiple passwords:');
for (let i = 1; i <= 3; i++) {
    const pwd = generator.generate({ length: 10 });
    console.log(`${i}. ${pwd}`);
}