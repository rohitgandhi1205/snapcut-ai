const imageInput = document.querySelector('#image-file');
const uploadArea = document.querySelector('.upload-area');
const uploadMessage = document.querySelector('#upload-message');
const processingIndicator = document.querySelector('#processing-indicator');
const previewPanel = document.querySelector('#preview-panel');
const imagePreview = document.querySelector('#image-preview');
const fileDetails = document.querySelector('#file-details');
const resultPanel = document.querySelector('#result-panel');
const resultTools = document.querySelector('#result-tools');
const resultCanvas = document.querySelector('#result-canvas');
const resultContext = resultCanvas.getContext('2d');
const removeImageButton = document.querySelector('#remove-image');
const removeBackgroundButton = document.querySelector('#remove-background');
const downloadResultButton = document.querySelector('#download-result');
const removeBackgroundButtonLabel = removeBackgroundButton.textContent;

const allowedTypes = new Set(['image/png', 'image/jpeg', 'image/webp']);
const maxFileSize = 10 * 1024 * 1024;
let previewUrl = null;
let selectedFile = null;
let processingInProgress = false;

function clearPreview() {
  selectedFile = null;

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  imagePreview.removeAttribute('src');
  resultContext.clearRect(0, 0, resultCanvas.width, resultCanvas.height);
  resultCanvas.width = 0;
  resultCanvas.height = 0;
  fileDetails.textContent = '';
  previewPanel.hidden = true;
  resultPanel.hidden = true;
  resultTools.hidden = true;
  removeBackgroundButton.disabled = true;
}

function showMessage(message, isError = false) {
  uploadMessage.textContent = message;
  uploadMessage.dataset.error = String(isError);
}

function formatFileSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function handleFile(file) {
  if (!file) return;

  if (!allowedTypes.has(file.type)) {
    clearPreview();
    showMessage('Please choose a PNG, JPG or WebP image.', true);
    imageInput.value = '';
    return;
  }

  if (file.size > maxFileSize) {
    clearPreview();
    showMessage('This image is over 10 MB. Choose a smaller file.', true);
    imageInput.value = '';
    return;
  }

  clearPreview();
  selectedFile = file;
  previewUrl = URL.createObjectURL(file);
  imagePreview.src = previewUrl;
  fileDetails.textContent = `${file.name} · ${formatFileSize(file.size)}`;
  previewPanel.hidden = false;
  removeBackgroundButton.disabled = processingInProgress;
  showMessage('Image ready. Click “Remove Background” to process it locally.');
  imageInput.value = '';
}

async function removeImageBackground() {
  if (!selectedFile || processingInProgress) return;

  const fileToProcess = selectedFile;
  const formData = new FormData();
  formData.append('file', fileToProcess);
  processingInProgress = true;
  removeBackgroundButton.disabled = true;
  removeBackgroundButton.textContent = 'Processing...';
  processingIndicator.hidden = false;
  resultPanel.hidden = true;
  resultTools.hidden = true;
  showMessage('Removing the background locally with BEN3. The first run may take a little longer.');

  try {
    const response = await fetch('/api/remove-background', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(errorBody.detail || `Background removal failed (${response.status}).`);
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.startsWith('image/png')) {
      throw new Error('The server response was not a PNG image.');
    }

    const resultBlob = await response.blob();
    if (selectedFile !== fileToProcess) return;

    const resultBitmap = await createImageBitmap(resultBlob);
    if (selectedFile !== fileToProcess) {
      resultBitmap.close();
      return;
    }

    resultCanvas.width = resultBitmap.width;
    resultCanvas.height = resultBitmap.height;
    resultContext.drawImage(resultBitmap, 0, 0);
    resultBitmap.close();
    resultPanel.hidden = false;
    resultTools.hidden = false;
    showMessage('Background removed automatically with local BEN3.');
  } catch (error) {
    if (selectedFile !== fileToProcess) return;
    const message = error instanceof TypeError
      ? 'Could not reach the local server. Make sure it is running and reload this page.'
      : error.message;
    showMessage(message, true);
  } finally {
    processingInProgress = false;
    processingIndicator.hidden = true;
    removeBackgroundButton.disabled = !selectedFile;
    removeBackgroundButton.textContent = removeBackgroundButtonLabel;
  }
}

function downloadResult() {
  if (!resultCanvas.width || !resultCanvas.height) return;

  resultCanvas.toBlob((blob) => {
    if (!blob) {
      showMessage('Could not create the PNG download. Try again.', true);
      return;
    }
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'snapcut-background-removed.png';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  }, 'image/png');
}

imageInput.addEventListener('change', () => handleFile(imageInput.files?.[0]));

uploadArea.addEventListener('dragover', (event) => {
  event.preventDefault();
  uploadArea.classList.add('is-dragging');
});

uploadArea.addEventListener('dragleave', (event) => {
  if (!uploadArea.contains(event.relatedTarget)) uploadArea.classList.remove('is-dragging');
});

uploadArea.addEventListener('drop', (event) => {
  event.preventDefault();
  uploadArea.classList.remove('is-dragging');
  handleFile(event.dataTransfer.files?.[0]);
});

imagePreview.addEventListener('error', () => {
  clearPreview();
  showMessage('This file could not be opened as an image. Try another file.', true);
});

removeImageButton.addEventListener('click', () => {
  clearPreview();
  showMessage('Image removed. Choose another image when you are ready.');
});

removeBackgroundButton.addEventListener('click', removeImageBackground);
downloadResultButton.addEventListener('click', downloadResult);
