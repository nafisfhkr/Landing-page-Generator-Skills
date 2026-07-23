import fitz # PyMuPDF
import os
import sys

def extract_images_from_pdf(pdf_path, output_dir="public/extracted"):
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    try:
        pdf_document = fitz.open(pdf_path)
    except Exception as e:
        print(f"Error opening PDF: {e}")
        return

    extracted_images = []
    
    for page_index in range(len(pdf_document)):
        page = pdf_document[page_index]
        image_list = page.get_images(full=True)
        
        for image_index, img in enumerate(image_list, start=1):
            xref = img[0]
            base_image = pdf_document.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            
            # Avoid extracting very small images (likely icons or artifacts)
            if len(image_bytes) < 2048:
                continue
                
            image_filename = f"img_page{page_index+1}_{image_index}.{image_ext}"
            image_filepath = os.path.join(output_dir, image_filename)
            
            with open(image_filepath, "wb") as image_file:
                image_file.write(image_bytes)
                
            # Path to use in the application
            app_path = f"/extracted/{image_filename}"
            extracted_images.append(app_path)
            
    print("--- EXTRACTED IMAGES ---")
    if extracted_images:
        for path in extracted_images:
            print(path)
    else:
        print("No suitable images found.")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python extract_assets.py <path_to_pdf> [output_dir]")
        sys.exit(1)
        
    pdf_path = sys.argv[1]
    output_dir = sys.argv[2] if len(sys.argv) > 2 else "public/extracted"
    
    extract_images_from_pdf(pdf_path, output_dir)
