document.getElementById('check-btn').addEventListener('click', async () => {
    const text = document.getElementById('text-input').value;
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = 'Checking...';

    if (!text.trim()) {
        resultsDiv.innerHTML = '<p class="error">Please enter some text to check.</p>';
        return;
    }

    try {
        const response = await fetch('https://api.languagetool.org/v2/check', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                text: text,
                language: 'en-US',
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to check grammar. Please try again.');
        }

        const data = await response.json();
        displayResults(data);
    } catch (error) {
        resultsDiv.innerHTML = `<p class="error">${error.message}</p>`;
    }
});

function displayResults(data) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    if (data.matches.length === 0) {
        resultsDiv.innerHTML = '<p>No errors found. Great job!</p>';
        return;
    }

    data.matches.forEach(match => {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error';
        errorDiv.innerHTML = `
            <strong>Error:</strong> ${match.message}<br>
            <strong>Suggestion:</strong> ${match.replacements.length > 0 ? match.replacements[0].value : 'No suggestion available'}<br>
            <strong>Context:</strong> ...${match.context.text.substring(match.context.offset, match.context.offset + match.context.length)}...
        `;
        resultsDiv.appendChild(errorDiv);
    });
}
