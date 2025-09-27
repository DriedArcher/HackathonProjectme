# Parking Sign Reader AI

This web application allows users to upload one or more images of parking signs, and it uses OCR and AI to provide a simple, easy-to-understand summary of the parking rules.

## Features

-   **Multiple Image Upload**: Users can select or drag-and-drop multiple images.
-   **Image Preview**: Shows a gallery of selected images before processing.
-   **Remove Images**: Users can remove images from the selection.
-   **AI-Powered Summarization**: Uses Google's Gemini Pro to summarize the extracted text from the signs.
-   **Translation**: Translates the summary into Spanish and French.

## How to Run the Application

### Prerequisites

-   Python 3.x
-   Tesseract OCR Engine

**Tesseract Installation:**

-   **Windows**: Download and run the installer from the [Tesseract at UB Mannheim](https://github.com/UB-Mannheim/tesseract/wiki) page. Make sure to add the Tesseract installation directory to your system's PATH.
-   **macOS**: `brew install tesseract`
-   **Linux (Debian/Ubuntu)**: `sudo apt-get install tesseract-ocr`

### Setup and Execution

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd ocr-backend
    ```

2.  **Create a virtual environment and activate it:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\\Scripts\\activate`
    ```

3.  **Install the required dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Run the Flask application:**
    ```bash
    python app.py
    ```

5.  **Open your web browser and navigate to:**
    [http://127.0.0.1:5000](http://127.0.0.1:5000)