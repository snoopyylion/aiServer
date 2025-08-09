const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: [0, 'Price cannot be negative']
  },
  originalPrice: {
    type: Number,
    required: [true, 'Original price is required'],
    min: [0, 'Original price cannot be negative']
  },
  quantity: {
    type: Number,
    required: [true, 'Product quantity is required'],
    min: [1, 'Quantity must be at least 1']
  },
  expiryDate: {
    type: Date,
    required: [true, 'Expiry date is required']
  },
  images: [{
    type: String,
    required: [true, 'At least one product image is required']
  }],
  category: {
    type: String,
    required: [true, 'Product category is required'],
    trim: true
  },
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Vendor is required']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'expired', 'sold'],
    default: 'pending'
  },
  isExpired: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for efficient querying
productSchema.index({ status: 1, expiryDate: 1, isActive: 1 });
productSchema.index({ vendor: 1 });
productSchema.index({ category: 1 });

// Method to check if product is expired
productSchema.methods.checkExpiry = function() {
  const now = new Date();
  this.isExpired = this.expiryDate <= now;
  if (this.isExpired && this.status !== 'expired') {
    this.status = 'expired';
  }
  return this.isExpired;
};

// Pre-save middleware to check expiry
productSchema.pre('save', function(next) {
  this.checkExpiry();
  next();
});

module.exports = mongoose.model('Product', productSchema); 