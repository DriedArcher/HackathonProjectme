# HackathonProject

This project is a web application that uses OCR and AI to read and summarize parking signs.

## Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/USERNAME/REPO-NAME.git
    cd REPO-NAME
    ```

2.  **Install dependencies:**

    First, install the Python packages:
    ```bash
    pip install -r ocr-backend/requirements.txt
    ```

    Next, install the Tesseract OCR engine, which is required for image-to-text conversion:
    ```bash
    # For Debian/Ubuntu
    sudo apt-get update && sudo apt-get install -y tesseract-ocr

    # For macOS (using Homebrew)
    # brew install tesseract
    ```

3.  **Configure the API Key:**

    This project requires a Google Gemini API key. You must set it as an environment variable named `GEMINI_API_KEY`.

    **On Linux or macOS:**
    ```bash
    export GEMINI_API_KEY="YOUR_API_KEY_HERE"
    ```

    **On Windows (PowerShell):**
    ```bash
    $env:GEMINI_API_KEY="YOUR_API_KEY_HERE"
    ```

    **Important:** Do not hardcode your API key in the source code. The application will not run without this environment variable set.

4.  **Run the application:**
    ```bash
    cd ocr-backend
    python app.py
    ```

5.  **Access the application:**

    Open your web browser and navigate to `http://localhost:5000`. You can now upload an image of a parking sign to get a summary of the rules.