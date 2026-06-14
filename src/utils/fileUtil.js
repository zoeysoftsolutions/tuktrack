import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage'
// Ensure you point this to wherever your Firebase initialization logic lives
import { app } from '@/firebase' 

import html2pdf from 'html2pdf.js'

/**
 * Captures a live HTML element (a page snapshot or a specific report component)
 * and converts it into a downloadable PDF completely client-side.
 *
 * @param {HTMLElement|string} elementOrId - The DOM element or its CSS ID selector (e.g., '#report-view').
 * @param {string}             filename    - Output filename (auto-appends .pdf if missing).
 */
export function downloadPageAsPDF(elementOrId, filename = 'page-snapshot.pdf') {
  const element = typeof elementOrId === 'string' 
    ? document.querySelector(elementOrId) 
    : elementOrId

  if (!element) {
    console.error('Target element for PDF snapshot not found.')
    return
  }

  const safeFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`

  // Configure html2pdf options
  const options = {
    margin:       10, // margins in mm
    filename:     safeFilename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true, logging: false }, 
    jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
  }

  // Generate and download instantly without uploading to storage
  html2pdf().set(options).from(element).save()
}

// Initialize Firebase Storage instance
const storage = getStorage(app)

// ─── Constants ────────────────────────────────────────────────────────────────

// Vite exposes environment variables via import.meta.env
const STORAGE_BUCKET = import.meta.env.VITE_STORAGE_BUCKET
/** Max width/height for compressed image uploads (pixels) */
const IMAGE_MAX_DIMENSION = Number(import.meta.env.VITE_IMAGE_MAX_DIMENSION) || 1200
/** JPEG compression quality for image uploads (0–1) */
const IMAGE_QUALITY = Number(import.meta.env.VITE_IMAGE_QUALITY) || 0.8


// ─── Upload ───────────────────────────────────────────────────────────────────

/**
 * Compresses an image File using an off-screen canvas before upload.
 * Preserves aspect ratio. Skips compression for SVG files.
 *
 * @param {File} file - The original image file.
 * @returns {Promise<Blob>} A compressed JPEG Blob, or the original file if not compressible.
 */
async function compressImage(file) {
  if (file.type === 'image/svg+xml') return file

  return new Promise((resolve, reject) => {
    const img = new Image()
    const objectUrl = URL.createObjectURL(file)

    img.onload = () => {
      URL.revokeObjectURL(objectUrl)

      let { width, height } = img

      // Scale down if either dimension exceeds the max
      if (width > IMAGE_MAX_DIMENSION || height > IMAGE_MAX_DIMENSION) {
        if (width >= height) {
          height = Math.round((height * IMAGE_MAX_DIMENSION) / width)
          width = IMAGE_MAX_DIMENSION
        } else {
          width = Math.round((width * IMAGE_MAX_DIMENSION) / height)
          height = IMAGE_MAX_DIMENSION
        }
      }

      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        reject(new Error('Could not get 2D context'))
        return
      }
      ctx.drawImage(img, 0, 0, width, height)

      canvas.toBlob(
        blob => (blob ? resolve(blob) : reject(new Error('Canvas compression failed'))),
        'image/jpeg',
        IMAGE_QUALITY,
      )
    }

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Image could not be loaded for compression'))
    }

    img.src = objectUrl
  })
}

/**
 * Uploads a file to cloud storage and returns its public URL path.
 *
 * - Images are compressed before upload to reduce storage costs.
 * - PDFs and other document types are uploaded as-is.
 *
 * @param {File}   file              - The File object from an <input> element.
 * @param {string} destinationFolder - Storage namespace (e.g. 'avatars', 'licenses').
 * @returns {Promise<string|null>}   The full download URL, or null if no file provided.
 */
export const uploadFile = async (file, destinationFolder) => {
  if (!file) return null

  try {
    const isImage = file.type.startsWith('image/')
    const payload = isImage ? await compressImage(file) : file

    // Sanitize filename
    const sanitizedName = file.name.replace(/\s+/g, '-').toLowerCase()
    const timestamp = Date.now()
    
    // Note: Firebase SDK automatically uses your default bucket. 
    // You only need to provide the internal file path directory structure.
    const storagePath = `${destinationFolder}/${timestamp}_${sanitizedName}`
    const storageRef = ref(storage, storagePath)

    // Upload with content-type metadata so browsers view instead of downloading blindly
    const snapshot = await uploadBytes(storageRef, payload, {
      contentType: file.type
    })

    // Fetch and return the actual download URL
    const downloadUrl = await getDownloadURL(snapshot.ref)
    return downloadUrl

  } catch (error) {
    console.error('Upload error details:', error)
    throw new Error('Failed during storage streaming: ' + error.message)
  }
}


// ─── Download: CSV ─────────────────────────────────────────────────────────────

/**
 * Converts a JSON array into a CSV file and triggers a browser download.
 *
 * Supports shallow nested keys using dot notation (e.g. 'operator.name').
 *
 * @param {Array<Object>} data     - Table rows from your queries.
 * @param {Array<string>} headers  - Column header labels.
 * @param {Array<string>} keys     - Object property paths matching each header.
 * @param {string}        filename - Output filename (auto-appends .csv if missing).
 */
export function downloadCSV(data, headers, keys, filename = 'export.csv') {
  if (!data?.length) return

  const rows = [headers.join(',')]

  for (const row of data) {
    const values = keys.map(key => {
      const val = key.split('.').reduce((obj, prop) => obj?.[prop], row)
      const str = val == null ? '' : String(val)
      return `"${str.replace(/"/g, '""')}"`
    })
    rows.push(values.join(','))
  }

  triggerDownload(
    new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' }),
    filename.endsWith('.csv') ? filename : `${filename}.csv`,
  )
}


// ─── Download: PDF ─────────────────────────────────────────────────────────────

/**
 * Downloads a PDF from a remote URL or triggers a save dialog for a local Blob/File.
 *
 * Remote URLs are fetched first to force a download rather than opening in the browser tab.
 *
 * @param {string|Blob} source   - A URL string or a Blob/File object.
 * @param {string}      filename - Output filename (auto-appends .pdf if missing).
 * @returns {Promise<void>}
 */
export async function downloadPDF(source, filename = 'document.pdf') {
  const safeFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`

  if (typeof source === 'string') {
    const response = await fetch(source)
    if (!response.ok) throw new Error(`Failed to fetch PDF: ${response.statusText}`)
    const blob = await response.blob()
    triggerDownload(blob, safeFilename)
  } else {
    triggerDownload(source, safeFilename)
  }
}


// ─── Download: Image ───────────────────────────────────────────────────────────

/**
 * Downloads an image from a URL or Blob, optionally reducing its resolution first.
 *
 * Use `compress: true` when downloading for sharing/export; omit it to preserve
 * full quality for archival downloads.
 *
 * @param {string|Blob} source             - A URL string or a Blob/File.
 * @param {string}      filename           - Output filename.
 * @param {Object}      [options]
 * @param {boolean}     [options.compress] - Resize and compress before download.
 * @returns {Promise<void>}
 */
export async function downloadImage(source, filename = 'image.jpg', { compress = false } = {}) {
  let blob

  if (typeof source === 'string') {
    const response = await fetch(source)
    if (!response.ok) throw new Error(`Failed to fetch image: ${response.statusText}`)
    blob = await response.blob()
  } else {
    blob = source
  }

  if (compress) {
    const file = blob instanceof File ? blob : new File([blob], filename, { type: blob.type })
    blob = await compressImage(file)
    filename = filename.replace(/\.(png|webp|gif|bmp)$/i, '.jpg')
    if (!filename.match(/\.(jpe?g|jpg)$/i)) filename += '.jpg'
  }

  triggerDownload(blob, filename)
}


// ─── Internal helper ──────────────────────────────────────────────────────────

/**
 * Creates a temporary anchor element to trigger a browser file download.
 * @param {Blob}   blob
 * @param {string} filename
 */
function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}