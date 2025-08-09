// routes/aiExpiry.js
const express = require('express');
const multer = require('multer');
const { verifyExpiry, checkAiServiceHealth } = require('../controllers/aiExpiryController');

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(), // Store in memory for processing
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept only image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Routes
/**
 * POST /api/ai-expiry/verify
 * Verify product expiry using AI
 * 
 * Form Data:
 * - image: Product image file
 * - expected_expiry: Expected expiry date (e.g., "04/2025")
 * - product_category: Product category (e.g., "food")
 */
router.post('/verify', upload.single('image'), verifyExpiry);

/**
 * GET /api/ai-expiry/health
 * Check AI service connectivity
 */
router.get('/health', checkAiServiceHealth);

// Error handling middleware for multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File size too large. Maximum size is 10MB'
      });
    }
  }
  
  if (error.message === 'Only image files are allowed') {
    return res.status(400).json({
      success: false,
      message: 'Only image files are allowed'
    });
  }
  
  next(error);
});

module.exports = router;
