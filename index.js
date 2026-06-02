const express = require('express');

const app = express();

const PORT = 8000;

app.get('/', (req, res) => {
	res.send('Hello World');
});

app.listen(PORT, (err) => {
	if (err) {
		console.error('Error starting server');
		process.exit(1);
	}
	console.log('Server is running');
});
