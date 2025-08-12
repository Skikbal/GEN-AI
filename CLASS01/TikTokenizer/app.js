const encodeingText = document.getElementById('encodeingText');
const encodeingResult = document.getElementById('encodeingResult');
const encodeingToken = document.getElementById('encodeingToken');
const decodeingText = document.getElementById('decodeingText');
const decodeingResult = document.getElementById('decodeingResult');
const decodingButton = document.getElementById('decodingButton');
const copyTokenBtn = document.getElementById('copyTokenBtn');

// Event Listeners
encodeingText.addEventListener('input', (e) => {
    let text = e.target.value.trim();
    if (!text) {
        encodeingResult.textContent = '';
        encodeingToken.textContent = '';
        return;
    }

    text = text.toLowerCase()
    let arrayText = text.split(/\s+/);
    const encodedArray = convertToAscii(arrayText);
    encodeingResult.innerHTML = ''; // Clear old content

    arrayText.forEach(word => {
        const span = document.createElement('span');
        span.textContent = word;
        span.classList.add('word-bubble');
        encodeingResult.appendChild(span);
    });

    encodeingToken.textContent = encodedArray.join(' ');

});
decodingButton.addEventListener('click', () => {
    let input = decodeingText.value;
    const decodedArray = decodeAscii(input);
    decodeingResult.textContent = decodedArray.join(' ');
})
copyTokenBtn.addEventListener('click', () => {
    const textToCopy = encodeingToken.textContent || encodeingToken.innerText;
    if (!textToCopy) return;

    // Use Clipboard API
    navigator.clipboard.writeText(textToCopy).then(() => {
        copyTokenBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyTokenBtn.innerHTML = '<i class="fas fa-copy"></i>';
        }, 1500);
    }).catch(err => {
        alert('Failed to copy text: ', err);
    });
});

// convert to ascii
function convertToAscii(input) {
    let asciiArray = [];
    for (let i = 0; i < input.length; i++) {
        let asciicode = '';
        for (let j = 0; j < input[i].length; j++) {
            asciicode += input[i][j].charCodeAt(0).toString().padStart(3, '0');
        }

        asciiArray.push(asciicode);
    }
    return asciiArray;
}

// decode ascii
function decodeAscii(input) {
    let arrayText = input.split(' ');
    let decodedArray = [];
    for (let i = 0; i < arrayText.length; i++) {
        const triplets = splitInToTriplets(arrayText[i]);
        const decodedWord = triplets.map((triplet) => String.fromCharCode(Number(triplet))).join('');
        decodedArray.push(decodedWord);
    }
    return decodedArray;
}
// split in to triplets
function splitInToTriplets(input) {
    let triplets = [];
    for (let i = 0; i < input.length; i += 3) {
        triplets.push(input.slice(i, i + 3));
    }
    return triplets;
}

