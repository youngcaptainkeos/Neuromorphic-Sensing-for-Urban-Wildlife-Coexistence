from flask import Flask, render_template, request, jsonify
from PIL import Image

app = Flask(__name__)

# ------------------------------
# Placeholder predict function
# ------------------------------
def dummy_predict(image: Image.Image):
    """
    This is a placeholder.
    Replace this function later with your model’s prediction logic.
    For now, it randomly returns 'Endangered' or 'Not Endangered'.
    """
    import random
    return random.choice(["🦁 Endangered", "🐾 Not Endangered"])


# ------------------------------
# Flask Routes
# ------------------------------
@app.route('/')
def home():
    return render_template('index.html')


@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'})

    file = request.files['file']
    image = Image.open(file.stream).convert("RGB")

    # When your model is ready, replace this line:
    # result = your_model_predict_function(image)
    result = dummy_predict(image)

    return jsonify({'result': result})


if __name__ == '__main__':
    app.run(debug=True)
