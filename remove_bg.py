import os
from rembg import remove

mascots_dir = r"d:\coding\weather application\public\mascots"

for filename in os.listdir(mascots_dir):
    if filename.endswith(".png") or filename.endswith(".webp"):
        input_path = os.path.join(mascots_dir, filename)
        
        try:
            print(f"Processing {filename}...")
            with open(input_path, "rb") as f:
                input_data = f.read()
            
            output_data = remove(input_data)
            
            with open(input_path, "wb") as f:
                f.write(output_data)
            print(f"Successfully processed {filename}")
        except Exception as e:
            print(f"Error processing {filename}: {e}")
