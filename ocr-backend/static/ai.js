// --- Interactivity Setup ---
// Ripple Effect Implementation
document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function(e){
        let circle = document.createElement('span');
        let rect = this.getBoundingClientRect();

        // Calculate position relative to the button
        circle.style.left = e.clientX - rect.left + "px";
        circle.style.top = e.clientY - rect.top + "px";

        this.appendChild(circle);
        setTimeout(() => circle.remove(), 600);
    });
});

// Confetti Burst Implementation (removed)

// --- Core Application Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('image-upload');
    const uploadLabel = document.getElementById('upload-label');
    const submitButton = document.getElementById('submit-button');
    const uploadText = document.getElementById('upload-text');
    const languageSelect = document.getElementById('language-select');
    const loadingIndicator = document.getElementById('loading');
    const resultsDiv = document.getElementById('results');
    const summaryContent = document.getElementById('summary-content');
    const translationContent = document.getElementById('translation-content');

    // --- Drag & Drop Event Handlers ---
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadLabel.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults (e) {
        e.preventDefault();
        e.stopPropagation();
    }

    uploadLabel.addEventListener('dragenter', () => uploadLabel.classList.add('drag-over'), false);
    uploadLabel.addEventListener('dragover', () => uploadLabel.classList.add('drag-over'), false);
    uploadLabel.addEventListener('dragleave', () => uploadLabel.classList.remove('drag-over'), false);

    uploadLabel.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        uploadLabel.classList.remove('drag-over');
        const dt = e.dataTransfer;
        const files = dt.files;

        if (files.length > 0) {
            fileInput.files = files;
            uploadText.textContent = `File selected: ${files[0].name}. Click Submit.`;
        }
    }

    async function handleFile(file) {
        if (!file) {
            alert('Please select a valid image file.');
            return;
        }

        loadingIndicator.classList.remove('hidden');
        resultsDiv.classList.add('hidden');
        uploadText.textContent = 'Processing...';
        submitButton.classList.add('hidden'); // Hide button during processing

        try {
            // Step 1: Upload image and get raw text
            const formData = new FormData();
            formData.append('image', file);

            const uploadResponse = await fetch('/upload', {
                method: 'POST',
                body: formData,
            });

            if (!uploadResponse.ok) {
                const errorData = await uploadResponse.json();
                throw new Error(errorData.error || 'Failed to upload image.');
            }

            const uploadData = await uploadResponse.json();
            const rawText = uploadData.raw_text;

            // Step 2: Send raw text to get summary and translation
            const summarizeResponse = await fetch('/backend/summarize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ raw_text: rawText }),
            });

            if (!summarizeResponse.ok) {
                const errorData = await summarizeResponse.json();
                throw new Error(errorData.error || 'Failed to get summary.');
            }

            const summarizeData = await summarizeResponse.json();

            // Step 3: Display results
            loadingIndicator.classList.add('hidden');
            resultsDiv.classList.remove('hidden');

            const language = languageSelect.value;
            let translatedText = summarizeData.summary; // Default to summary
            if (language === 'es') {
                translatedText = summarizeData.translation_es;
            } else if (language === 'fr') {
                translatedText = summarizeData.translation_fr;
            }

            typeWriter(summaryContent, summarizeData.summary, () => {
                translationContent.innerHTML = translatedText;
            });

            uploadText.textContent = 'Drag & Drop or Click to Select Image';

        } catch (error) {
            loadingIndicator.classList.add('hidden');
            alert(`An error occurred: ${error.message}`);
            uploadText.textContent = 'Drag & Drop or Click to Select Image';
            console.error('Error:', error);
        } finally {
            submitButton.classList.remove('hidden'); // Show button again
        }
    }

    function typeWriter(element, text, callback) {
        element.innerHTML = '';
        element.classList.remove('summary-ready');
        element.classList.add('summary-content-typing');
        let i = 0;
        const speed = 20; // Typing speed in ms

        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                element.classList.remove('summary-content-typing');
                element.classList.add('summary-ready');
                if (callback) callback();
            }
        }
        type();
    }

    // Handle file selection change to update upload text
    fileInput.addEventListener('change', () => {
        const file = fileInput.files[0];
        if (file) {
            handleFile(file);
        }
    });

    // Updated handleDrop to use handleFile
    function handleDrop(e) {
        uploadLabel.classList.remove('drag-over');
        const dt = e.dataTransfer;
        const file = dt.files[0];

        if (file) {
            handleFile(file);
        }
    }
});