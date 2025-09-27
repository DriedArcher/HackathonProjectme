import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()

        try:
            await page.goto("http://127.0.0.1:5000")

            # Screenshot before upload
            await page.screenshot(path="jules-scratch/verification/01_initial_page.png")

            # Set files for upload
            await page.locator("#file-input").set_input_files([
                "jules-scratch/verification/dummy_image.png",
                "jules-scratch/verification/dummy_image.png" # Uploading the same image twice for testing
            ])

            # Screenshot after selecting files to show the gallery
            await page.wait_for_selector(".image-preview")
            await page.screenshot(path="jules-scratch/verification/02_files_selected.png")

            # Test removing an image
            await page.locator(".remove-btn").first.click()
            await page.screenshot(path="jules-scratch/verification/03_one_file_removed.png")

            # Click submit and wait for results
            async with page.expect_response("**/summarize**") as response_info:
                await page.locator("#submit-button").click()

            await page.wait_for_selector("#results:not([style*='display: none'])")
            await page.screenshot(path="jules-scratch/verification/04_results_displayed.png")

        except Exception as e:
            print(f"An error occurred: {e}")
            await page.screenshot(path="jules-scratch/verification/error.png")
        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(main())