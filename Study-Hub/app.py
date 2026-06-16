from flask import Flask, request, send_file
from pptx import Presentation
from pptx.util import Inches, Pt
import io
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
@app.route('/')
def index():
    return "Flask server is running!"
@app.route('/create_ppt', methods=['POST'])
def create_ppt():
    data = request.json
    template_path = 'C:/Users/Khadija/Desktop/Study-Hub/myenv/Presentation.pptx'
    presentation = Presentation(template_path)

    for slide_data in data['slides']:
        slide = presentation.slides.add_slide(presentation.slide_layouts[1])

        # Assuming the first item is the heading
        heading_text = slide_data['content'][0]
        paragraph_texts = slide_data['content'][1:]

        # Set the slide title (heading)
        title_shape = slide.shapes.title
        title_shape.text = heading_text

        # Format the heading
        for paragraph in title_shape.text_frame.paragraphs:
            for run in paragraph.runs:
                run.font.bold = True
                run.font.size = Pt(18)

        # Add paragraphs
        left, top, width, height = Inches(1), Inches(2), Inches(8.5), Inches(5)
        textbox = slide.shapes.add_textbox(left, top, width, height)
        text_frame = textbox.text_frame
        text_frame.clear()  # Clear any existing content

        for idx, paragraph_text in enumerate(paragraph_texts):
            p = text_frame.add_paragraph() if idx > 0 else text_frame.paragraphs[0]
            p.text = paragraph_text
            p.level = 0  # Set paragraph level (0 for normal paragraph)
            p.font.size = Pt(14)

    # Save the presentation to a binary stream
    pptx_io = io.BytesIO()
    presentation.save(pptx_io)
    pptx_io.seek(0)

    return send_file(
        pptx_io,
        mimetype='application/vnd.openxmlformats-officedocument.presentationml.presentation',
        as_attachment=True,
        download_name='presentation.pptx'
    )


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)