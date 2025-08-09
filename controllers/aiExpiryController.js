// controllers/aiExpiryController.js
const axios = require('axios');
const FormData = require('form-data');

// Configuration - you can move these to environment variables
const AI_SERVICE_URL = process.env.AI_SERVICE_URL;

/**
 * Verify product expiry using AI microservice
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const verifyExpiry = async (req, res) => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    // Extract form data from request body
    const { expected_expiry, product_category } = req.body;

    // Validate required fields
    if (!expected_expiry) {
      return res.status(400).json({
        success: false,
        message: 'expected_expiry is required'
      });
    }

    if (!product_category) {
      return res.status(400).json({
        success: false,
        message: 'product_category is required'
      });
    }

    // Create FormData for the AI microservice
    const formData = new FormData();
    formData.append('image', req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype
    });
    formData.append('expected_expiry', expected_expiry);
    formData.append('product_category', product_category);

    // Make request to AI microservice
    const response = await axios.post(`${AI_SERVICE_URL}/verify`, formData, {
      headers: {
        ...formData.getHeaders(),
        'Content-Type': 'multipart/form-data'
      },
      timeout: 30000 // 30 second timeout
    });

    // Return the AI service response
    res.json({
      success: true,
      data: response.data
    });

  } catch (error) {
    console.error('Error calling AI expiry service:', error);

    // Handle different types of errors
    if (error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        success: false,
        message: 'AI service is currently unavailable'
      });
    }

    if (error.response) {
      // AI service returned an error
      return res.status(error.response.status).json({
        success: false,
        message: error.response.data?.message || 'AI service error',
        details: error.response.data
      });
    }

    // Generic server error
    res.status(500).json({
      success: false,
      message: 'Internal server error while processing image'
    });
  }
};

/**
 * Health check for AI service connectivity
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const checkAiServiceHealth = async (req, res) => {
  try {
    const response = await axios.get(`${AI_SERVICE_URL}/`, {
      timeout: 5000
    });
    
    res.json({
      success: true,
      message: 'AI service is healthy',
      service_url: AI_SERVICE_URL,
      status: response.status
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'AI service is unavailable',
      service_url: AI_SERVICE_URL,
      error: error.message
    });
  }
};

module.exports = {
  verifyExpiry,
  checkAiServiceHealth
};