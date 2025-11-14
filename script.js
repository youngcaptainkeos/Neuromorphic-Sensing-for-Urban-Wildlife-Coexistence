const fileInput = document.getElementById("fileInput");
const uploadButton = document.getElementById("uploadButton");
const predictButton = document.getElementById("predictButton");
const preview = document.getElementById("preview");
const loader = document.getElementById("loader");
const result = document.getElementById("result");

// Open file picker
uploadButton.onclick = () => fileInput.click();

// Preview selected image
fileInput.onchange = () => {
  const file = fileInput.files[0];
  if (file) {
    preview.src = URL.createObjectURL(file);
    preview.hidden = false;
    predictButton.disabled = false;
    result.textContent = "";
  }
};

// Send image to backend for classification
predictButton.onclick = async () => {
  const file = fileInput.files[0];
  if (!file) return;

  loader.hidden = false;
  result.textContent = "";
  predictButton.disabled = true;

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("/predict", {
      method: "POST",
      body: formData,
    });
    const data = await response.json();

    loader.hidden = true;
    result.textContent = data.result || "Error!";
    predictButton.disabled = false;
  } catch (err) {
    loader.hidden = true;
    result.textContent = "❌ Error connecting to backend.";
    predictButton.disabled = false;
  }
};
