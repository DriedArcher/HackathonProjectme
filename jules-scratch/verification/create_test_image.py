from PIL import Image, ImageDraw, ImageFont

def create_dummy_image(text="PARKING 2 HOURS LIMIT", width=400, height=100, output_path="jules-scratch/verification/dummy_image.png"):
    """
    Generates a simple PNG image with the specified text.
    """
    try:
        # Create a black image
        img = Image.new('RGB', (width, height), color = 'black')
        d = ImageDraw.Draw(img)

        # Use a default font
        try:
            font = ImageFont.truetype("arial.ttf", 40)
        except IOError:
            font = ImageFont.load_default()

        # Calculate text size and position
        text_bbox = d.textbbox((0, 0), text, font=font)
        text_width = text_bbox[2] - text_bbox[0]
        text_height = text_bbox[3] - text_bbox[1]
        x = (width - text_width) / 2
        y = (height - text_height) / 2

        # Add text to the image
        d.text((x, y), text, fill=(255, 255, 255), font=font)

        # Save the image
        img.save(output_path)
        print(f"Image saved to {output_path}")

    except Exception as e:
        print(f"An error occurred while creating the image: {e}")

if __name__ == "__main__":
    create_dummy_image()