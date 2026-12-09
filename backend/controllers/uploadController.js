// backend/controllers/uploadController.js
const fs = require('fs');
const path = require('path');
const { uploadToCloudinary } = require('../utils/cloudinary');

const saveLocally = (file) => {
  const uploadsDir = path.resolve(__dirname, '../uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  const ext = path.extname(file.originalname || '').toLowerCase() || '.png';
  const baseName = path
    .basename(file.originalname || 'image', ext)
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 40);
  const filename = `${Date.now()}-${baseName || 'image'}${ext}`;
  fs.writeFileSync(path.join(uploadsDir, filename), file.buffer);
  return `/uploads/${filename}`;
};

// @desc  Upload image to Cloudinary (with local /uploads fallback)
// @route POST /api/upload
exports.uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded.' });
    }

    const folder = req.body.folder || '3dunity/products';
    const hasCloudinary =
      Boolean(process.env.CLOUDINARY_CLOUD_NAME?.trim()) &&
      Boolean(process.env.CLOUDINARY_API_KEY?.trim()) &&
      Boolean(process.env.CLOUDINARY_API_SECRET?.trim());

    if (hasCloudinary) {
      try {
        const result = await uploadToCloudinary(req.file.buffer, folder);
        return res.json({
          success: true,
          data: {
            url: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
          },
        });
      } catch (cloudErr) {
        console.error('Cloudinary upload failed, falling back to local /uploads:', cloudErr.message);
      }
    }

    const localUrl = saveLocally(req.file);
    return res.json({
      success: true,
      data: {
        url: localUrl,
        publicId: path.basename(localUrl),
        storage: 'local',
      },
    });
  } catch (err) {
    console.error('Upload error:', err);
    next(err);
  }
};
