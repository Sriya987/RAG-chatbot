from pypdf import PdfReader

def load_pdf(file):
    reader = PdfReader(file)
    return "".join(page.extract_text() for page in reader.pages)