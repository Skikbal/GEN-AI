# Encode - Custom Tokenizer Web Application

### [**Live Demo**](https://gen-ai-tokenizer-git-main-skikbals-projects.vercel.app/)
### Overview

**Encode** is a web application that converts input sentences into a custom token format by splitting the sentence into words, then converting each character in the word into a 3-digit ASCII code. The app also supports decoding these tokenized codes back into the original sentence.


### Features

* **Encode sentences:** Splits the input text into words and converts each character to a fixed 3-digit ASCII representation.
* **Decode tokens:** Reverses the encoded tokens back into readable text.
* **Copy to clipboard:** Users can easily copy the encoded tokens to their clipboard for further use.

### How It Works

1. **Encoding Process**

   * The input sentence is split into words based on spaces.
   * Each character in a word is converted to its ASCII code and padded to 3 digits (e.g., 'a' → "097").
   * These codes are concatenated to form a token representing each word.

2. **Decoding Process**

   * The encoded tokens are split into 3-digit segments.
   * Each segment is converted back to its corresponding ASCII character.
   * Characters are joined to reconstruct the original words and sentence.

### Screenshots
![alt text](image.png)


### Technologies Used

* HTML, CSS, JavaScript
* Clipboard API for copy functionality

### Future Improvements

* Case sensitivity preservation.
* Persistent vocabulary storage for learned tokens.
* UI enhancements with live tokenization feedback.
