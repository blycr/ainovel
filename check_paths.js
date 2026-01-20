const fs = require('fs');
try {
    const content = fs.readFileSync('out/index.html', 'utf-8');
    // Look for both src="..." and JSON-encoded properties
    const matches = content.match(/src="[^"]*images\/[^"]*"/g) || [];
    console.log('Found src attributes:', matches);

    // Check for JSON encoded props which might look like "src":"/images/..."
    const jsonMatches = content.match(/"src":"[^"]*images\/[^"]*"/g) || [];
    console.log('Found JSON encoded src:', jsonMatches);
} catch (e) {
    console.error(e);
}
